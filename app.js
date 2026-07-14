/*
   KSNerdDex - Knife Steel Visualizer Application Logic
   Uses Chart.js for data visualization and window.STEEL_DATA for database
*/

document.addEventListener('DOMContentLoaded', () => {
  // Ensure database is loaded
  if (typeof window.STEEL_DATA === 'undefined') {
    console.error("STEEL_DATA not found. Please ensure steels.js is loaded.");
    return;
  }

  const steels = window.STEEL_DATA;

  // --- STATE ---
  let chart = null;
  let hoveredSteelName = null;
  let selectedSteelName = null;
  let currentTheme = 'dark'; // 'dark' or 'light'

  // --- DOM ELEMENTS ---
  // Header
  const themeToggle = document.getElementById('themeToggle');
  const themeIcon = document.getElementById('themeIcon');
  const xAxisSelect = document.getElementById('xAxisSelect');
  const yAxisSelect = document.getElementById('yAxisSelect');
  
  // Info & Credits Modal
  const infoToggle = document.getElementById('infoToggle');
  const infoModal = document.getElementById('infoModal');
  const closeModal = document.getElementById('closeModal');

  // Left Filters
  const steelSearch = document.getElementById('steelSearch');
  const typeStainless = document.getElementById('typeStainless');
  const typeHighAlloy = document.getElementById('typeHighAlloy');
  const typeCarbon = document.getElementById('typeCarbon');
  const hideMultipleHardness = document.getElementById('hideMultipleHardness');
  const showGraphLabels = document.getElementById('showGraphLabels');

  // Legend List
  const legendList = document.getElementById('legendList');
  const activeCount = document.getElementById('activeCount');

  // Detail Drawer
  const detailDrawer = document.getElementById('detailDrawer');
  const closeDrawer = document.getElementById('closeDrawer');
  const drawerSteelName = document.getElementById('drawerSteelName');
  const drawerBadge = document.getElementById('drawerBadge');
  const drawerDescription = document.getElementById('drawerDescription');
  const drawerHrc = document.getElementById('drawerHrc');
  const drawerPrice = document.getElementById('drawerPrice');
  
  const gaugeToughnessVal = document.getElementById('gaugeToughnessVal');
  const gaugeToughnessFill = document.getElementById('gaugeToughnessFill');
  const gaugeEdgeVal = document.getElementById('gaugeEdgeVal');
  const gaugeEdgeFill = document.getElementById('gaugeEdgeFill');
  const gaugeCorrosionVal = document.getElementById('gaugeCorrosionVal');
  const gaugeCorrosionFill = document.getElementById('gaugeCorrosionFill');
  
  const compositionContainer = document.getElementById('compositionContainer');
  const variantsTableBody = document.getElementById('variantsTableBody');

  // --- MAP ELEMENTS ABBREVIATIONS TO FULL NAMES ---
  const elementNames = {
    "C": "Carbon",
    "Cr": "Chromium",
    "V": "Vanadium",
    "Mo": "Molybdenum",
    "W": "Tungsten",
    "Co": "Cobalt",
    "N": "Nitrogen",
    "Nb": "Niobium",
    "Mn": "Manganese",
    "Si": "Silicon",
    "Ni": "Nickel"
  };

  // --- COLOR CONFIGURATION BY STEEL CATEGORY ---
  function getSteelColor(name, isHover = false) {
    const steel = steels.find(s => s.name === name);
    if (!steel) return '#9ca3af';

    const type = steel.type;
    if (type === 'Stainless') {
      // Cyan
      return currentTheme === 'light' ? (isHover ? '#0891b2' : '#0e7490') : (isHover ? '#22d3ee' : '#06b6d4');
    } else if (type === 'High Alloy / High Speed') {
      // Emerald Green
      return currentTheme === 'light' ? (isHover ? '#059669' : '#047857') : (isHover ? '#34d399' : '#10b981');
    } else {
      // Carbon / Low Alloy - Orange/Red
      return currentTheme === 'light' ? (isHover ? '#ea580c' : '#c2410c') : (isHover ? '#fb923c' : '#f97316');
    }
  }

  // --- THEME MANAGEMENT ---
  if (window.matchMedia && window.matchMedia('(prefers-color-scheme: light)').matches) {
    setLightTheme();
  }

  themeToggle.addEventListener('click', () => {
    if (document.body.classList.contains('light-theme')) {
      setDarkTheme();
    } else {
      setLightTheme();
    }
  });

  function setLightTheme() {
    document.body.classList.add('light-theme');
    currentTheme = 'light';
    themeIcon.innerHTML = `
      <!-- Moon icon -->
      <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"></path>
    `;
    updateApp();
  }

  function setDarkTheme() {
    document.body.classList.remove('light-theme');
    currentTheme = 'dark';
    themeIcon.innerHTML = `
      <!-- Sun icon -->
      <circle cx="12" cy="12" r="5"></circle>
      <line x1="12" y1="1" x2="12" y2="3"></line>
      <line x1="12" y1="21" x2="12" y2="23"></line>
      <line x1="4.22" y1="4.22" x2="5.64" y2="5.64"></line>
      <line x1="18.36" y1="18.36" x2="19.78" y2="19.78"></line>
      <line x1="1" y1="12" x2="3" y2="12"></line>
      <line x1="21" y1="12" x2="23" y2="12"></line>
      <line x1="4.22" y1="19.78" x2="5.64" y2="18.36"></line>
      <line x1="18.36" y1="5.64" x2="19.78" y2="4.22"></line>
    `;
    updateApp();
  }

  // Helper to draw rounded rectangles on canvas
  function drawRoundedRect(ctx, x, y, width, height, radius) {
    ctx.beginPath();
    ctx.moveTo(x + radius, y);
    ctx.lineTo(x + width - radius, y);
    ctx.quadraticCurveTo(x + width, y, x + width, y + radius);
    ctx.lineTo(x + width, y + height - radius);
    ctx.quadraticCurveTo(x + width, y + height, x + width - radius, y + height);
    ctx.lineTo(x + radius, y + height);
    ctx.quadraticCurveTo(x, y + height, x, y + height - radius);
    ctx.lineTo(x, y + radius);
    ctx.quadraticCurveTo(x, y, x + radius, y);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
  }

  // --- CUSTOM GRAPH LABELS PLUGIN (Larrin-Style text labels next to points) ---
  const steelLabelsPlugin = {
    id: 'steelLabels',
    afterDatasetsDraw(chartInstance) {
      const showLabels = showGraphLabels.checked;
      if (!showLabels) {
        chartInstance.steelLabelBoxes = [];
        return;
      }
      
      const ctx = chartInstance.ctx;
      ctx.save();
      ctx.font = 'bold 9px "Inter", sans-serif';
      ctx.textBaseline = 'middle';
      
      const labelBoxes = [];
      
      chartInstance.data.datasets.forEach((dataset, datasetIndex) => {
        const meta = chartInstance.getDatasetMeta(datasetIndex);
        if (meta.hidden) return;
        
        meta.data.forEach((element, index) => {
          const rawPoint = dataset.data[index];
          const x = element.x;
          const y = element.y;
          const steelName = dataset.label;
          
          // Measure text size
          const textWidth = ctx.measureText(steelName).width;
          const labelWidth = textWidth + 8;
          const labelHeight = 14;
          
          // Search for a candidate offset position that doesn't overlap existing label boxes
          const candidates = [
            { dx: 9, dy: -8 },               // Top right
            { dx: 9, dy: 8 },                // Bottom right
            { dx: -labelWidth - 9, dy: -8 }, // Top left
            { dx: -labelWidth - 9, dy: 8 },  // Bottom left
            { dx: 0, dy: -18 },              // Straight up
            { dx: 0, dy: 18 }                // Straight down
          ];
          
          let bestBox = null;
          let foundPosition = false;
          
          for (let i = 0; i < candidates.length; i++) {
            const cand = candidates[i];
            const left = x + cand.dx;
            const top = y + cand.dy - labelHeight / 2;
            const right = left + labelWidth;
            const bottom = top + labelHeight;
            
            const candidateBox = { left, top, right, bottom, steelName };
            
            // Overlap check
            let overlaps = false;
            for (let j = 0; j < labelBoxes.length; j++) {
              const placed = labelBoxes[j];
              if (!(candidateBox.right < placed.left || 
                    candidateBox.left > placed.right || 
                    candidateBox.bottom < placed.top || 
                    candidateBox.top > placed.bottom)) {
                overlaps = true;
                break;
              }
            }
            
            if (!overlaps) {
              bestBox = candidateBox;
              foundPosition = true;
              break;
            }
          }
          
          if (!foundPosition) {
            // Default to top-right if no position is completely clear
            const cand = candidates[0];
            const left = x + cand.dx;
            const top = y + cand.dy - labelHeight / 2;
            const right = left + labelWidth;
            const bottom = top + labelHeight;
            bestBox = { left, top, right, bottom, steelName };
          }
          
          labelBoxes.push(bestBox);
          
          // Render label bubble background
          ctx.fillStyle = currentTheme === 'dark' ? 'rgba(15, 23, 42, 0.85)' : 'rgba(255, 255, 255, 0.9)';
          ctx.strokeStyle = dataset.borderColor;
          ctx.lineWidth = 1;
          
          // If this label belongs to the selected steel, make its outline thicker
          if (selectedSteelName === steelName) {
            ctx.lineWidth = 2.5;
          }
          
          drawRoundedRect(ctx, bestBox.left, bestBox.top, labelWidth, labelHeight, 4);
          
          // Render text label
          ctx.fillStyle = currentTheme === 'dark' ? '#f3f4f6' : '#0f172a';
          ctx.fillText(steelName, bestBox.left + 4, bestBox.top + labelHeight / 2);
          
          // Render thin connecting leader line
          ctx.beginPath();
          ctx.strokeStyle = dataset.borderColor;
          ctx.lineWidth = selectedSteelName === steelName ? 1.2 : 0.5;
          ctx.moveTo(x, y);
          
          let targetX = bestBox.left;
          if (x > bestBox.right) targetX = bestBox.right;
          else if (x >= bestBox.left && x <= bestBox.right) targetX = x;
          
          let targetY = bestBox.top + labelHeight / 2;
          ctx.lineTo(targetX, targetY);
          ctx.stroke();
        });
      });
      
      // Save boxes on the chart object so onClick event can query them
      chartInstance.steelLabelBoxes = labelBoxes;
      ctx.restore();
    }
  };

  // --- STANDARD AXIS LIMITS MAP (Ensures stable framing instead of auto-scaling) ---
  function getAxisLimits(key) {
    if (key === 'hardness') {
      return { min: 54, max: 71 };
    } else if (key === 'edge_retention') {
      return { min: 0, max: 13 };
    } else if (key === 'toughness') {
      return { min: 0, max: 11 };
    } else if (key === 'corrosion') {
      return { min: -0.5, max: 10.5 };
    } else if (key === 'catra_tcc_mm') {
      return { min: 0, max: 1100 };
    } else if (key === 'toughness_ft_lbs') {
      return { min: 0, max: 60 };
    }
    return { min: undefined, max: undefined };
  }

  // --- CHART OPTIONS & INIT ---
  function initChart() {
    const ctx = document.getElementById('mainChart').getContext('2d');
    
    const gridColor = currentTheme === 'dark' ? 'rgba(255, 255, 255, 0.06)' : 'rgba(0, 0, 0, 0.05)';
    const textColor = currentTheme === 'dark' ? '#9ca3af' : '#64748b';

    chart = new Chart(ctx, {
      type: 'scatter',
      data: {
        datasets: []
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        animation: {
          duration: 350,
          easing: 'easeOutQuart'
        },
        plugins: {
          legend: {
            display: false // Using custom interactive HTML legend
          },
          tooltip: {
            enabled: true,
            backgroundColor: currentTheme === 'dark' ? 'rgba(15, 23, 42, 0.95)' : 'rgba(255, 255, 255, 0.95)',
            titleColor: currentTheme === 'dark' ? '#f3f4f6' : '#0f172a',
            bodyColor: currentTheme === 'dark' ? '#9ca3af' : '#64748b',
            borderColor: currentTheme === 'dark' ? 'rgba(255,255,255,0.1)' : 'rgba(0,0,0,0.06)',
            borderWidth: 1,
            padding: 12,
            cornerRadius: 8,
            titleFont: {
              family: "'Outfit', 'Inter', sans-serif",
              size: 14,
              weight: 'bold'
            },
            bodyFont: {
              family: "'Inter', sans-serif",
              size: 12
            },
            callbacks: {
              title: (context) => {
                const datasetIndex = context[0].datasetIndex;
                return chart.data.datasets[datasetIndex].label;
              },
              label: (context) => {
                const p = context.raw;
                // Show full steel attributes on hover
                return [
                  `Type: ${p.type}`,
                  `Hardness: ${p.hardness} HRC`,
                  ...(p.toughness != null ? [`Toughness: ${p.toughness} / 10`] : []),
                  ...(p.edge_retention != null ? [`Edge Retention: ${p.edge_retention} / 12`] : []),
                  ...(p.toughness != null ? [`Corrosion Resistance: ${p.corrosion} / 10`] : []),
                  ...(p.catra_tcc_mm != null ? [`CATRA TCC: ${p.catra_tcc_mm} mm`] : []),
                  ...(p.toughness_ft_lbs != null ? [`Charpy: ${p.toughness_ft_lbs} ft-lbs`] : []),
                  `Price: ${p.price}`
                ];
              }
            }
          }
        },
        scales: {
          x: {
            grid: {
              color: gridColor
            },
            ticks: {
              color: textColor,
              font: {
                family: "'Inter', sans-serif"
              }
            },
            title: {
              display: true,
              text: xAxisSelect.options[xAxisSelect.selectedIndex].text,
              color: currentTheme === 'dark' ? '#f3f4f6' : '#0f172a',
              font: {
                family: "'Outfit', 'Inter', sans-serif",
                size: 13,
                weight: '600'
              }
            }
          },
          y: {
            grid: {
              color: gridColor
            },
            ticks: {
              color: textColor,
              font: {
                family: "'Inter', sans-serif"
              }
            },
            title: {
              display: true,
              text: yAxisSelect.options[yAxisSelect.selectedIndex].text,
              color: currentTheme === 'dark' ? '#f3f4f6' : '#0f172a',
              font: {
                family: "'Outfit', 'Inter', sans-serif",
                size: 13,
                weight: '600'
              }
            }
          }
        },
        hover: {
          mode: 'nearest',
          intersect: true
        },
        onHover: (event, chartElements) => {
          if (chartElements.length > 0) {
            const index = chartElements[0].datasetIndex;
            const steelName = chart.data.datasets[index].label;
            if (hoveredSteelName !== steelName) {
              hoveredSteelName = steelName;
              highlightLegendRow(steelName);
            }
          } else {
            if (hoveredSteelName !== null) {
              hoveredSteelName = null;
              clearLegendHighlights();
            }
          }
        },
        onClick: (event, chartElements) => {
          // 1. Check if user clicked on a text label box
          const showLabels = showGraphLabels.checked;
          let labelClicked = false;
          if (showLabels && chart.steelLabelBoxes) {
            const clickX = event.x;
            const clickY = event.y;
            const clickedBox = chart.steelLabelBoxes.find(box => 
              clickX >= box.left && clickX <= box.right && 
              clickY >= box.top && clickY <= box.bottom
            );
            if (clickedBox) {
              openSteelDetails(clickedBox.steelName);
              labelClicked = true;
              return;
            }
          }

          // 2. Clicked on the plotted points (dots)
          if (chartElements.length > 0) {
            const index = chartElements[0].datasetIndex;
            const steelName = chart.data.datasets[index].label;
            openSteelDetails(steelName);
            return;
          }

          // 3. Clicked "outside" on empty chart canvas area: Unselect
          if (!labelClicked && chartElements.length === 0) {
            if (selectedSteelName !== null) {
              closeSteelDetails();
            }
          }
        }
      },
      plugins: [steelLabelsPlugin]
    });
  }

  // --- FILTER LOGIC ---
  function getFilteredSteels() {
    const search = steelSearch.value.toLowerCase().trim();
    const showStainless = typeStainless.checked;
    const showHighAlloy = typeHighAlloy.checked;
    const showCarbon = typeCarbon.checked;

    return steels.filter(steel => {
      // 1. Search term match
      if (search && !steel.name.toLowerCase().includes(search)) {
        return false;
      }

      // 2. Type toggles match
      if (steel.type === 'Stainless' && !showStainless) return false;
      if (steel.type === 'High Alloy / High Speed' && !showHighAlloy) return false;
      if (steel.type === 'Carbon / Low Alloy' && !showCarbon) return false;

      return true;
    });
  }

  // --- DATASET MAPPING FOR CHART ---
  function updateChart(filteredSteels) {
    if (!chart) return;

    const xKey = xAxisSelect.value;
    const yKey = yAxisSelect.value;
    const hideExtraHardness = hideMultipleHardness.checked;

    // Helper to map values from steel variants/properties
    const getValue = (steel, variant, key) => {
      if (key === 'hardness') return variant.hardness;
      if (key === 'toughness') return variant.toughness;
      if (key === 'edge_retention') return variant.edge_retention;
      if (key === 'corrosion') return steel.corrosion;
      if (key === 'catra_tcc_mm') return variant.catra_tcc_mm ?? null;
      if (key === 'toughness_ft_lbs') return variant.toughness_ft_lbs ?? null;
      return 0;
    };

    // Mapping dictionary to track overlapping points for visual Jittering
    const coordinatesCount = {};

    const datasets = filteredSteels.map((steel) => {
      let plottedVariants = [];
      if (hideExtraHardness) {
        const def = steel.variants.find(v => v.is_default) || steel.variants[0];
        plottedVariants = [def];
      } else {
        plottedVariants = steel.variants;
      }

      // Map raw points — skip steels that have no value for raw axes
      const points = plottedVariants.flatMap(v => {
        const rawX = getValue(steel, v, xKey);
        const rawY = getValue(steel, v, yKey);
        if (rawX == null || rawY == null) return [];

        // Jitter Offset Logic for Overlapping Points
        const key = `${rawX.toFixed(2)},${rawY.toFixed(2)}`;
        let finalX = rawX;
        let finalY = rawY;
        
        if (key in coordinatesCount) {
          coordinatesCount[key]++;
          const index = coordinatesCount[key];
          
          // Spiral angle offsets for visual separation
          const angle = (index * 0.5) * Math.PI;
          const jitterRadius = 0.08; // Small offset visible on the scale of ratings
          
          finalX += Math.cos(angle) * jitterRadius;
          finalY += Math.sin(angle) * jitterRadius;
        } else {
          coordinatesCount[key] = 0;
        }

        return {
          x: finalX,
          y: finalY,
          rawX: rawX, // Store original coordinates for Tooltips and Details
          rawY: rawY,
          hardness: v.hardness,
          toughness: v.toughness ?? null,
          edge_retention: v.edge_retention ?? null,
          corrosion: steel.corrosion,
          catra_tcc_mm: v.catra_tcc_mm ?? null,
          toughness_ft_lbs: v.toughness_ft_lbs ?? null,
          price: steel.price,
          type: steel.type
        };
      });

      // Lines connect variants if multiple hardnesses are plotted
      const hasVariantSpecificAxis = xKey !== 'corrosion' || yKey !== 'corrosion';
      const showLine = points.length > 1 && !hideExtraHardness && hasVariantSpecificAxis;

      // Default highlight sizes
      let opacity = 0.8;
      let borderWidth = 2;
      let radius = 6;
      let color = getSteelColor(steel.name);

      // Embolden point size and border if selected or hovered
      if (hoveredSteelName !== null) {
        if (hoveredSteelName === steel.name) {
          opacity = 1.0;
          borderWidth = 4;
          radius = 9;
        } else {
          // Fade out un-hovered steels
          color = makeTransparent(color, 0.1);
          borderWidth = 1;
          radius = 3;
        }
      } else if (selectedSteelName !== null) {
        if (selectedSteelName === steel.name) {
          opacity = 1.0;
          borderWidth = 4.5;
          radius = 9.5;
        } else {
          // Slightly dim unselected steels to make selected steel pop
          color = makeTransparent(color, 0.35);
          borderWidth = 1.5;
          radius = 4.5;
        }
      }

      return {
        label: steel.name,
        data: points,
        showLine: showLine,
        fill: false,
        borderColor: color,
        backgroundColor: color,
        borderWidth: borderWidth,
        pointRadius: radius,
        pointHoverRadius: radius + 3,
        pointStyle: 'circle',
        tension: 0.1,
        originalBorderColor: getSteelColor(steel.name),
        originalRadius: radius
      };
    });

    chart.data.datasets = datasets;
    
    // Update labels and scales
    chart.options.scales.x.title.text = xAxisSelect.options[xAxisSelect.selectedIndex].text;
    chart.options.scales.y.title.text = yAxisSelect.options[yAxisSelect.selectedIndex].text;
    
    // Apply fixed axes limits
    const xLimits = getAxisLimits(xKey);
    const yLimits = getAxisLimits(yKey);
    chart.options.scales.x.min = xLimits.min;
    chart.options.scales.x.max = xLimits.max;
    chart.options.scales.y.min = yLimits.min;
    chart.options.scales.y.max = yLimits.max;

    const gridColor = currentTheme === 'dark' ? 'rgba(255, 255, 255, 0.06)' : 'rgba(0, 0, 0, 0.05)';
    const textColor = currentTheme === 'dark' ? '#9ca3af' : '#64748b';
    chart.options.scales.x.grid.color = gridColor;
    chart.options.scales.y.grid.color = gridColor;
    chart.options.scales.x.ticks.color = textColor;
    chart.options.scales.y.ticks.color = textColor;
    chart.options.scales.x.title.color = currentTheme === 'dark' ? '#f3f4f6' : '#0f172a';
    chart.options.scales.y.title.color = currentTheme === 'dark' ? '#f3f4f6' : '#0f172a';

    chart.update('none');
  }

  // --- LEGEND MANAGEMENT ---
  function renderLegend(filteredSteels) {
    legendList.innerHTML = '';
    activeCount.textContent = filteredSteels.length;

    if (filteredSteels.length === 0) {
      legendList.innerHTML = `
        <div class="empty-legend">
          <span>❌</span>
          <p>No steels match the active filters.</p>
        </div>
      `;
      return;
    }

    filteredSteels.forEach(steel => {
      const li = document.createElement('li');
      li.className = 'legend-item';
      li.dataset.name = steel.name;
      
      if (selectedSteelName === steel.name) {
        li.classList.add('highlighted');
      }

      const defVariant = steel.variants.find(v => v.is_default) || steel.variants[0];

      // Assign type classes for legend markers (shape is circle for all, but colored by type)
      const color = getSteelColor(steel.name);

      li.innerHTML = `
        <div class="checkbox-indicator indicator-stainless" style="background-color: ${color}; border-radius: 50%;"></div>
        <div class="legend-item-name">${steel.name}</div>
        <div class="legend-item-stats">H:${defVariant.hardness} T:${defVariant.toughness} E:${defVariant.edge_retention}</div>
      `;

      // Legend Item Interactions
      li.addEventListener('mouseenter', () => {
        hoveredSteelName = steel.name;
        highlightChartDataset(steel.name);
        highlightLegendRow(steel.name);
      });

      li.addEventListener('mouseleave', () => {
        hoveredSteelName = null;
        clearChartHighlight();
        clearLegendHighlights();
      });

      li.addEventListener('click', () => {
        openSteelDetails(steel.name);
      });

      legendList.appendChild(li);
    });
  }

  // --- DUAL HIGHLIGHTING INTERACTIONS ---
  function highlightChartDataset(steelName) {
    if (!chart) return;
    
    chart.data.datasets.forEach(dataset => {
      if (dataset.label === steelName) {
        dataset.borderWidth = 4;
        dataset.pointRadius = 9;
        dataset.pointHoverRadius = 12;
        dataset.borderColor = dataset.originalBorderColor;
        dataset.backgroundColor = dataset.originalBorderColor;
      } else {
        dataset.borderWidth = 1;
        dataset.pointRadius = 3;
        dataset.pointHoverRadius = 5;
        // Make color faded
        const color = dataset.originalBorderColor;
        dataset.borderColor = makeTransparent(color, 0.1);
        dataset.backgroundColor = makeTransparent(color, 0.1);
      }
    });
    chart.update('none');
  }

  function clearChartHighlight() {
    if (!chart) return;
    
    chart.data.datasets.forEach(dataset => {
      const color = dataset.originalBorderColor;
      // Re-apply selection state styling if not hovering
      if (selectedSteelName !== null) {
        if (dataset.label === selectedSteelName) {
          dataset.borderWidth = 4.5;
          dataset.pointRadius = 9.5;
          dataset.pointHoverRadius = 12.5;
          dataset.borderColor = color;
          dataset.backgroundColor = color;
        } else {
          dataset.borderWidth = 1.5;
          dataset.pointRadius = 4.5;
          dataset.pointHoverRadius = 7.5;
          dataset.borderColor = makeTransparent(color, 0.35);
          dataset.backgroundColor = makeTransparent(color, 0.35);
        }
      } else {
        // Normal state
        dataset.borderWidth = 2;
        dataset.pointRadius = 6;
        dataset.pointHoverRadius = 9;
        dataset.borderColor = color;
        dataset.backgroundColor = color;
      }
    });
    chart.update('none');
  }

  function highlightLegendRow(steelName) {
    clearLegendHighlights();
    const item = legendList.querySelector(`[data-name="${steelName}"]`);
    if (item) {
      item.classList.add('highlighted');
      item.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }
  }

  function clearLegendHighlights() {
    const items = legendList.querySelectorAll('.legend-item');
    items.forEach(item => {
      if (item.dataset.name !== selectedSteelName) {
        item.classList.remove('highlighted');
      }
    });
  }

  function makeTransparent(colorString, opacity) {
    if (colorString.startsWith('hsl')) {
      return colorString.replace(')', `, ${opacity})`).replace('hsl', 'hsla');
    }
    // Handle Hex transparency conversions
    if (colorString.startsWith('#')) {
      const hex = colorString.slice(1);
      const r = parseInt(hex.slice(0, 2), 16);
      const g = parseInt(hex.slice(2, 4), 16);
      const b = parseInt(hex.slice(4, 6), 16);
      return `rgba(${r}, ${g}, ${b}, ${opacity})`;
    }
    return colorString;
  }

  // --- DETAIL DRAWER MANAGEMENT ---
  function openSteelDetails(steelName) {
    const steel = steels.find(s => s.name === steelName);
    if (!steel) return;

    selectedSteelName = steelName;

    // Highlight selected row in legend
    clearLegendHighlights();
    const item = legendList.querySelector(`[data-name="${steelName}"]`);
    if (item) item.classList.add('highlighted');

    drawerSteelName.textContent = steel.name;
    drawerDescription.textContent = steel.description;
    drawerPrice.textContent = steel.price;
    
    drawerBadge.className = 'steel-type-badge';
    if (steel.type === 'Stainless') {
      drawerBadge.classList.add('badge-stainless');
      drawerBadge.textContent = 'Stainless';
    } else if (steel.type === 'High Alloy / High Speed') {
      drawerBadge.classList.add('badge-high-alloy');
      drawerBadge.textContent = 'High Alloy / High Speed';
    } else {
      drawerBadge.classList.add('badge-carbon');
      drawerBadge.textContent = 'Carbon / Low Alloy';
    }

    const defVariant = steel.variants.find(v => v.is_default) || steel.variants[0];
    drawerHrc.textContent = `${defVariant.hardness} HRC`;

    gaugeToughnessVal.textContent = `${defVariant.toughness}/10`;
    gaugeToughnessFill.style.width = `${defVariant.toughness * 10}%`;

    gaugeEdgeVal.textContent = `${defVariant.edge_retention}/12`;
    gaugeEdgeFill.style.width = `${(defVariant.edge_retention / 12) * 100}%`;

    gaugeCorrosionVal.textContent = `${steel.corrosion}/10`;
    gaugeCorrosionFill.style.width = `${steel.corrosion * 10}%`;

    // Raw test data section
    const rawSection = document.getElementById('rawDataSection');
    const rawTccCard = document.getElementById('rawTccCard');
    const rawFtLbsCard = document.getElementById('rawFtLbsCard');
    const rawCorrCard = document.getElementById('rawCorrCard');
    // Find the best test-data variant for display: closest HRC to default
    const testVariants = steel.variants.filter(v => !v.is_default && (v.catra_tcc_mm != null || v.toughness_ft_lbs != null));
    const bestTest = testVariants.sort((a, b) => Math.abs(a.hardness - defVariant.hardness) - Math.abs(b.hardness - defVariant.hardness))[0];
    const bestTcc  = testVariants.filter(v => v.catra_tcc_mm != null).sort((a, b) => Math.abs(a.hardness - defVariant.hardness) - Math.abs(b.hardness - defVariant.hardness))[0];
    const bestFtlb = testVariants.filter(v => v.toughness_ft_lbs != null).sort((a, b) => Math.abs(a.hardness - defVariant.hardness) - Math.abs(b.hardness - defVariant.hardness))[0];

    const hasTcc  = bestTcc  != null;
    const hasFtLbs = bestFtlb != null;
    const hasCorr = steel.corrosion_raw;
    rawSection.style.display = (hasTcc || hasFtLbs || hasCorr) ? '' : 'none';
    rawTccCard.style.display  = hasTcc   ? '' : 'none';
    rawFtLbsCard.style.display = hasFtLbs ? '' : 'none';
    rawCorrCard.style.display  = hasCorr  ? '' : 'none';
    if (hasTcc)   { document.getElementById('rawTccVal').textContent   = `${bestTcc.catra_tcc_mm} (${bestTcc.hardness} HRC)`; }
    if (hasFtLbs) { document.getElementById('rawFtLbsVal').textContent = `${bestFtlb.toughness_ft_lbs} (${bestFtlb.hardness} HRC)`; }
    if (hasCorr)  { document.getElementById('rawCorrVal').textContent  = steel.corrosion_raw; }

    compositionContainer.innerHTML = '';
    const comp = steel.composition || {};
    
    const sortedElements = Object.entries(comp).sort((a, b) => {
      const order = { "C": 1, "Cr": 2, "V": 3, "N": 4, "Mo": 5, "W": 6, "Nb": 7, "Co": 8 };
      const orderA = order[a[0]] || 99;
      const orderB = order[b[0]] || 99;
      return orderA - orderB;
    });

    sortedElements.forEach(([el, val]) => {
      const elName = elementNames[el] || el;
      const badge = document.createElement('div');
      badge.className = 'comp-badge';
      badge.innerHTML = `
        <span class="comp-element">${el}</span>
        <span class="comp-value">${val}%</span>
        <span class="comp-name">${elName}</span>
      `;
      compositionContainer.appendChild(badge);
    });

    if (sortedElements.length === 0) {
      compositionContainer.innerHTML = `
        <div style="grid-column: span 3; font-size: 0.8rem; color: var(--text-muted);">
          Composition details unavailable for this entry.
        </div>
      `;
    }

    variantsTableBody.innerHTML = '';
    steel.variants.forEach(v => {
      const tr = document.createElement('tr');
      if (v.is_default) {
        tr.className = 'active-variant';
      }
      const tccCell  = v.catra_tcc_mm      != null ? `${v.catra_tcc_mm} mm`      : '—';
      const ftlbCell = v.toughness_ft_lbs != null ? `${v.toughness_ft_lbs} ft-lbs` : '—';
      const tCell    = v.toughness        != null ? `${v.toughness} / 10`           : '—';
      const eCell    = v.edge_retention   != null ? `${v.edge_retention} / 12`      : '—';
      tr.innerHTML = `
        <td>${v.hardness} HRC ${v.is_default ? '(Default)' : ''}</td>
        <td>${tCell}</td>
        <td>${eCell}</td>
        <td>${tccCell}</td>
        <td>${ftlbCell}</td>
      `;
      variantsTableBody.appendChild(tr);
    });

    detailDrawer.classList.add('open');
    
    // Refresh the chart to visually highlight the selected steel
    updateChart(getFilteredSteels());
  }

  // Close selection details and reset chart highlights
  function closeSteelDetails() {
    selectedSteelName = null;
    detailDrawer.classList.remove('open');
    clearLegendHighlights();
    updateChart(getFilteredSteels());
  }

  closeDrawer.addEventListener('click', closeSteelDetails);

  // --- INFO MODAL EVENT LISTENERS ---
  infoToggle.addEventListener('click', () => {
    infoModal.classList.add('open');
  });

  closeModal.addEventListener('click', () => {
    infoModal.classList.remove('open');
  });

  infoModal.addEventListener('click', (event) => {
    if (event.target === infoModal) {
      infoModal.classList.remove('open');
    }
  });

  // --- KEYBOARD & EVENT LISTENERS ---
  // Global Escape key listener to clear selections and close modals
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' || event.key === 'Esc') {
      if (infoModal.classList.contains('open')) {
        infoModal.classList.remove('open');
      } else if (selectedSteelName !== null) {
        closeSteelDetails();
      }
    }
  });

  // --- GENERAL APP UPDATE DISPATCH ---
  function updateApp() {
    const filtered = getFilteredSteels();
    updateChart(filtered);
    renderLegend(filtered);
  }

  // --- EVENTS REGISTER ---
  steelSearch.addEventListener('input', updateApp);
  typeStainless.addEventListener('change', updateApp);
  typeHighAlloy.addEventListener('change', updateApp);
  typeCarbon.addEventListener('change', updateApp);
  hideMultipleHardness.addEventListener('change', updateApp);
  showGraphLabels.addEventListener('change', updateApp);

  xAxisSelect.addEventListener('change', () => {
    closeSteelDetails();
    updateApp();
  });
  
  yAxisSelect.addEventListener('change', () => {
    closeSteelDetails();
    updateApp();
  });

  // --- INIT START ---
  initChart();
  updateApp();
});
