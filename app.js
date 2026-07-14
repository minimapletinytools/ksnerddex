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
  let renderer3d = null;     // Canvas3D instance (null when 3D is off)

  // --- DOM ELEMENTS ---
  // Header
  const themeToggle = document.getElementById('themeToggle');
  const themeIcon = document.getElementById('themeIcon');
  const xAxisSelect = document.getElementById('xAxisSelect');
  const yAxisSelect = document.getElementById('yAxisSelect');
  const zAxisEnabled = document.getElementById('zAxisEnabled');
  const zAxisGroup   = document.getElementById('zAxisGroup');
  const zAxisSelect  = document.getElementById('zAxisSelect');
  const zFocusBar    = document.getElementById('zFocusBar');
  const zFocusSlider = document.getElementById('zFocusSlider');
  const zFocusReadout = document.getElementById('zFocusReadout');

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
                  `Toughness: ${p.toughness} / 10`,
                  `Edge Retention: ${p.edge_retention} / 12`,
                  `Corrosion Resistance: ${p.corrosion} / 10`,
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

      // Map raw points — skip variants that have no value for the selected axes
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
          toughness: v.toughness,
          edge_retention: v.edge_retention,
          corrosion: steel.corrosion,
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
      tr.innerHTML = `
        <td>${v.hardness} HRC ${v.is_default ? '(Default)' : ''}</td>
        <td>${v.toughness} / 10</td>
        <td>${v.edge_retention} / 12</td>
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
    if (zAxisEnabled.checked) {
      // Show the 3D canvas first so the browser computes its layout dimensions,
      // then create/update the renderer inside a rAF so _syncSize() reads real px.
      document.getElementById('mainChart').style.display = 'none';
      document.getElementById('chart3d').style.display   = 'block';

      const xKey   = xAxisSelect.value, yKey = yAxisSelect.value, zKey = zAxisSelect.value;
      const xLabel = xAxisSelect.options[xAxisSelect.selectedIndex].text;
      const yLabel = yAxisSelect.options[yAxisSelect.selectedIndex].text;
      const zLabel = zAxisSelect.options[zAxisSelect.selectedIndex].text;

      requestAnimationFrame(() => {
        if (!renderer3d) {
          renderer3d = new Canvas3D(document.getElementById('chart3d'), {
            getSteelColor: getSteelColor,
            getTheme: () => currentTheme,
            onHover: (name) => { hoveredSteelName = name; renderLegend(getFilteredSteels()); },
            onSelect: (steel) => { selectedSteelName = steel.name; openSteelDetails(steel.name); },
          });
        }
        renderer3d.setData(filtered, xKey, yKey, zKey, xLabel, yLabel, zLabel);
        updateZFocusReadout();
      });
    } else {
      // Restore 2D mode
      document.getElementById('mainChart').style.display = 'block';
      document.getElementById('chart3d').style.display   = 'none';
      updateChart(filtered);
    }
    renderLegend(filtered);
  }

  function updateZFocusReadout() {
    if (!renderer3d) return;
    const zn = parseInt(zFocusSlider.value) / 1000;
    const [zMin, zMax] = renderer3d.zRange;
    const val = zMin + zn * (zMax - zMin);
    zFocusReadout.textContent = Number.isFinite(val) ? val.toFixed(1) : '—';
  }

  // ─── Canvas3D ─────────────────────────────────────────────────────────────
  class Canvas3D {
    constructor(canvas, opts) {
      this.canvas = canvas;
      this.ctx = canvas.getContext('2d');
      this.opts = opts;
      this.data = [];
      this.xRange = [0, 1]; this.yRange = [0, 1]; this.zRange = [0, 1];
      this.xLabel = ''; this.yLabel = ''; this.zLabel = '';
      this.xKey = ''; this.yKey = ''; this.zKey = '';
      this.zFocus = 0.5;  // normalized 0–1
      this.FOCUS_W = 0.20; // width of focus band
      this.Z_ANG = 32 * Math.PI / 180;
      this.Z_SCALE = 0.38; // bigger = more visible depth separation between layers
      this._hits = [];
      this._raf = null;
      this._resizeObs = new ResizeObserver(() => { this._syncSize(); if (this.data.length) this.render(); });
      this._resizeObs.observe(canvas.parentElement);
      canvas.addEventListener('mousemove', e => this._onMouseMove(e));
      canvas.addEventListener('mouseleave', () => { this._hover(null); });
      canvas.addEventListener('click',     e => this._onClick(e));
    }

    setData(steels, xKey, yKey, zKey, xLabel, yLabel, zLabel) {
      this.xKey = xKey; this.yKey = yKey; this.zKey = zKey;
      this.xLabel = xLabel; this.yLabel = yLabel; this.zLabel = zLabel;
      const pts = [];
      for (const s of steels) {
        const def = s.variants.find(v => v.is_default) || s.variants[0];
        const x = this._val(s, def, xKey);
        const y = this._val(s, def, yKey);
        const z = this._val(s, def, zKey);
        if (x == null || y == null || z == null) continue;
        pts.push({ s, v: def, x, y, z });
      }
      const xs = pts.map(p => p.x), ys = pts.map(p => p.y), zs = pts.map(p => p.z);
      this.xRange = [Math.min(...xs), Math.max(...xs)];
      this.yRange = [Math.min(...ys), Math.max(...ys)];
      this.zRange = [Math.min(...zs), Math.max(...zs)];
      this.data = pts;
      this._syncSize();
      this.render();
    }

    setZFocus(v) { this.zFocus = v; this.render(); }

    _val(steel, variant, key) {
      if (key === 'hardness')       return variant.hardness;
      if (key === 'toughness')      return variant.toughness ?? null;
      if (key === 'edge_retention') return variant.edge_retention ?? null;
      if (key === 'corrosion')      return steel.corrosion ?? null;
      return null;
    }

    // Shared easing: steep initial drop, then levels off toward the floor.
    // Uses (1-x)^2.5: drops ~27% in first 10% of range, then gentler tail.
    _focusFade(dist) {
      const hw = this.FOCUS_W / 2;
      if (dist <= hw) return 1;
      const x = Math.min(1, (dist - hw) / 0.5);
      return Math.max(0.06, Math.pow(1 - x, 2.5));
    }

    _norm(v, range) {
      if (range[1] === range[0]) return 0.5;
      return (v - range[0]) / (range[1] - range[0]);
    }

    _syncSize() {
      const p = this.canvas.parentElement;
      if (!p) return;
      this.canvas.width  = p.clientWidth;
      this.canvas.height = p.clientHeight;
    }

    // Project normalized (xn, yn, zn) → screen coords
    // Z-axis goes upper-RIGHT at Z_ANG above horizontal (+x direction)
    _project(xn, yn, zn, L) {
      return {
        x: L.left + xn * L.pw + zn * L.pw * this.Z_SCALE * Math.cos(this.Z_ANG),
        y: L.top  + (1 - yn) * L.ph - zn * L.ph * this.Z_SCALE * Math.sin(this.Z_ANG),
      };
    }

    _layout() {
      const W = this.canvas.width, H = this.canvas.height;
      const zs = this.Z_SCALE, ca = Math.cos(this.Z_ANG), sa = Math.sin(this.Z_ANG);
      // Solve for pw/ph so the max-z corner (xn=1,yn=1,zn=1) stays inside canvas
      const pw = Math.floor((W - 82) / (1 + zs * ca));
      const ph = Math.floor((H - 70) / (1 + zs * sa));
      return {
        left: 62,
        top:  18 + Math.round(ph * zs * sa), // shift down so z=1 top row clears edge
        pw, ph, W, H,
      };
    }

    render() {
      const ctx = this.ctx;
      const L = this._layout();
      const W = L.W, H = L.H;
      const dark = this.opts.getTheme() === 'dark';
      const bg   = dark ? '#0b0f19' : '#f8fafc';
      const gc   = dark ? 'rgba(255,255,255,0.055)' : 'rgba(0,0,0,0.055)';
      const ac   = dark ? 'rgba(255,255,255,0.22)'  : 'rgba(0,0,0,0.18)';
      const tc   = dark ? '#9ca3af' : '#64748b';
      const zc   = '#a78bfa';

      ctx.clearRect(0, 0, W, H);
      ctx.fillStyle = bg;
      ctx.fillRect(0, 0, W, H);

      this._drawGrid(ctx, L, gc, ac, zc, tc);

      // Sort back→front by z (descending zn so back drawn first)
      const sorted = [...this.data].sort((a, b) =>
        this._norm(b.z, this.zRange) - this._norm(a.z, this.zRange));

      this._hits = [];
      for (const pt of sorted) {
        const xn = this._norm(pt.x, this.xRange);
        const yn = this._norm(pt.y, this.yRange);
        const zn = this._norm(pt.z, this.zRange);
        const { x, y } = this._project(xn, yn, zn, L);

        // Focus effect — power-curve: steep initial drop then slower tail
        const dist = Math.abs(zn - this.zFocus);
        const t    = Math.max(0.25, this._focusFade(dist));
        // size: in-focus 5.5px, out-of-focus minimum 3.75px
        const r    = 5 * (0.65 + 0.45 * t);
        const isH  = hoveredSteelName === pt.s.name;
        const isSel = selectedSteelName === pt.s.name;
        const fr   = isH ? r * 1.4 : r;
        const alpha = t * (isH || isSel ? 1.0 : 0.88);

        ctx.save();
        ctx.globalAlpha = alpha;
        ctx.beginPath();
        ctx.arc(x, y, fr, 0, Math.PI * 2);
        ctx.fillStyle   = this.opts.getSteelColor(pt.s.name, isH);
        ctx.strokeStyle = dark ? `rgba(255,255,255,${0.15 + t * 0.2})` : `rgba(0,0,0,${0.1 + t * 0.15})`;
        ctx.lineWidth   = isH ? 2 : 1;
        ctx.fill();
        ctx.stroke();

        // Glow ring for in-focus hovered point
        if (isH && t > 0.6) {
          ctx.beginPath();
          ctx.arc(x, y, fr + 4, 0, Math.PI * 2);
          ctx.strokeStyle = this.opts.getSteelColor(pt.s.name, true);
          ctx.globalAlpha = alpha * 0.35;
          ctx.lineWidth   = 2;
          ctx.stroke();
        }
        ctx.restore();

        // Labels: font size + weight track t; opacity too
        const fSize = Math.round(7 + t * 4.5);  // 7px far → 11.5px in-focus
        ctx.save();
        ctx.globalAlpha = Math.min(1, t * 1.25) * (isH ? 1 : 0.88);
        ctx.fillStyle = tc;
        ctx.font = t > 0.65 ? `bold ${fSize}px Inter, sans-serif` : `${fSize}px Inter, sans-serif`;
        ctx.textBaseline = 'middle';
        ctx.fillText(pt.s.name, x + fr + 4, y);
        ctx.restore();

        this._hits.push({ x, y, r: Math.max(fr, 5), s: pt.s, v: pt.v });
      }

      // Draw Z focus band indicator
      this._drawFocusBand(ctx, L, zc);
    }

    _drawGrid(ctx, L, gc, ac, zc, tc) {
      const N = 5;
      ctx.save();

      // ── Single sliding XY focus plane ─────────────────────────────────────
      // One grid at the current focus position — moves with the slider.
      const fmt = v => Math.abs(v) >= 100 ? Math.round(v).toString() : v.toFixed(1);
      const fz = this.zFocus;
      ctx.strokeStyle = zc;
      ctx.lineWidth   = 1;
      ctx.globalAlpha = 0.45;
      for (let i = 0; i <= N; i++) {
        const xn = i / N;
        const v0 = this._project(xn, 0, fz, L), v1 = this._project(xn, 1, fz, L);
        ctx.beginPath(); ctx.moveTo(v0.x, v0.y); ctx.lineTo(v1.x, v1.y); ctx.stroke();
        const yn = i / N;
        const h0 = this._project(0, yn, fz, L), h1 = this._project(1, yn, fz, L);
        ctx.beginPath(); ctx.moveTo(h0.x, h0.y); ctx.lineTo(h1.x, h1.y); ctx.stroke();
      }
      // ── Connector lines: each X/Y tick at z=0 → same position on focus plane
      ctx.strokeStyle = zc; ctx.lineWidth = 0.7; ctx.globalAlpha = 0.28;
      ctx.setLineDash([3, 4]);
      for (let i = 0; i <= N; i++) {
        // X ticks along bottom edge
        const xn = i / N;
        const ax = this._project(xn, 0, 0, L), bx = this._project(xn, 0, fz, L);
        ctx.beginPath(); ctx.moveTo(ax.x, ax.y); ctx.lineTo(bx.x, bx.y); ctx.stroke();
        // Y ticks along left edge
        const yn = i / N;
        const ay = this._project(0, yn, 0, L), by = this._project(0, yn, fz, L);
        ctx.beginPath(); ctx.moveTo(ay.x, ay.y); ctx.lineTo(by.x, by.y); ctx.stroke();
      }
      ctx.setLineDash([]); ctx.globalAlpha = 1;

      // ── Box edges along Z (connecting the planes at corners) ──────────────
      ctx.strokeStyle = gc; ctx.lineWidth = 0.5; ctx.globalAlpha = 0.3;
      for (const [xn, yn] of [[0,0],[1,0],[0,1],[1,1]]) {
        const p0 = this._project(xn, yn, 0, L), p1 = this._project(xn, yn, 1, L);
        ctx.beginPath(); ctx.moveTo(p0.x, p0.y); ctx.lineTo(p1.x, p1.y); ctx.stroke();
      }
      ctx.globalAlpha = 1;

      // ── Main axes ─────────────────────────────────────────────────────────
      ctx.lineWidth = 1.5;
      ctx.strokeStyle = ac;
      const xa = this._project(0,0,0,L), xb = this._project(1,0,0,L);
      ctx.beginPath(); ctx.moveTo(xa.x,xa.y); ctx.lineTo(xb.x,xb.y); ctx.stroke();
      const ya = this._project(0,0,0,L), yb = this._project(0,1,0,L);
      ctx.beginPath(); ctx.moveTo(ya.x,ya.y); ctx.lineTo(yb.x,yb.y); ctx.stroke();
      ctx.strokeStyle = zc;
      const za = this._project(0,0,0,L), zb = this._project(0,0,1,L);
      ctx.beginPath(); ctx.moveTo(za.x,za.y); ctx.lineTo(zb.x,zb.y); ctx.stroke();

      // ── Tick labels (X, Y at z=0; Z along the z-axis) ────────────────────
      ctx.font = '10px Inter, sans-serif'; ctx.globalAlpha = 1;

      ctx.fillStyle = tc; ctx.textAlign = 'center';
      for (let i = 0; i <= N; i++) {
        const xn = i/N, v = this.xRange[0] + xn*(this.xRange[1]-this.xRange[0]);
        const p = this._project(xn,0,0,L); ctx.fillText(fmt(v), p.x, p.y+15);
      }
      ctx.textAlign = 'right';
      for (let i = 0; i <= N; i++) {
        const yn = i/N, v = this.yRange[0] + yn*(this.yRange[1]-this.yRange[0]);
        const p = this._project(0,yn,0,L); ctx.fillText(fmt(v), p.x-7, p.y+3);
      }
      ctx.fillStyle = '#c4b5fd'; ctx.textAlign = 'left';
      for (let i = 0; i <= N; i++) {
        const zn = i/N, v = this.zRange[0] + zn*(this.zRange[1]-this.zRange[0]);
        const p = this._project(0,0,zn,L); ctx.fillText(fmt(v), p.x+6, p.y+10);
      }

      // ── Axis labels ───────────────────────────────────────────────────────
      ctx.font = 'bold 11px Inter, sans-serif';
      ctx.fillStyle = tc; ctx.textAlign = 'center';
      const xm = this._project(0.5,0,0,L); ctx.fillText(this.xLabel, xm.x, xm.y+36);
      const ym = this._project(0,0.5,0,L);
      ctx.save(); ctx.translate(ym.x-44, ym.y); ctx.rotate(-Math.PI/2);
      ctx.textAlign = 'center'; ctx.fillText(this.yLabel, 0, 0); ctx.restore();
      // Z label sits above/right of the midpoint of the z-axis
      ctx.fillStyle = zc; ctx.textAlign = 'left';
      const zm = this._project(0,0,0.55,L); ctx.fillText(this.zLabel, zm.x+8, zm.y-10);

      ctx.restore();
    }

    _drawFocusBand(ctx, L, zc) {
      const p = this._project(0, 0, this.zFocus, L);
      ctx.save();
      // Glow ring
      ctx.beginPath();
      ctx.arc(p.x, p.y, 7, 0, Math.PI * 2);
      ctx.strokeStyle = '#c4b5fd';
      ctx.lineWidth   = 1.5;
      ctx.globalAlpha = 0.35;
      ctx.stroke();
      // Filled dot
      ctx.beginPath();
      ctx.arc(p.x, p.y, 4, 0, Math.PI * 2);
      ctx.fillStyle   = '#c4b5fd';
      ctx.globalAlpha = 0.95;
      ctx.fill();
      ctx.restore();
    }

    _hover(name) {
      if (hoveredSteelName !== name) {
        hoveredSteelName = name;
        this.opts.onHover(name);
        this.render();
      }
    }

    _onMouseMove(e) {
      const r = this.canvas.getBoundingClientRect();
      const mx = (e.clientX - r.left) * (this.canvas.width / r.width);
      const my = (e.clientY - r.top)  * (this.canvas.height / r.height);
      let best = null, bestD = Infinity;
      for (const h of this._hits) {
        const d = Math.hypot(mx - h.x, my - h.y);
        if (d < h.r + 8 && d < bestD) { bestD = d; best = h; }
      }
      this._hover(best ? best.s.name : null);
      this.canvas.style.cursor = best ? 'pointer' : 'default';
    }

    _onClick(e) {
      const r = this.canvas.getBoundingClientRect();
      const mx = (e.clientX - r.left) * (this.canvas.width / r.width);
      const my = (e.clientY - r.top)  * (this.canvas.height / r.height);
      let best = null, bestD = Infinity;
      for (const h of this._hits) {
        const d = Math.hypot(mx - h.x, my - h.y);
        if (d < h.r + 10 && d < bestD) { bestD = d; best = h; }
      }
      if (best) { selectedSteelName = best.s.name; this.opts.onSelect(best.s); this.render(); }
    }

    destroy() {
      this._resizeObs.disconnect();
    }
  }
  // ─────────────────────────────────────────────────────────────────────────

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

  zAxisEnabled.addEventListener('change', () => {
    const on = zAxisEnabled.checked;
    zAxisGroup.style.display  = on ? 'flex' : 'none';
    zFocusBar.style.display   = on ? 'flex' : 'none';
    if (!on && renderer3d) { renderer3d.destroy(); renderer3d = null; }
    closeSteelDetails();
    updateApp();
  });

  zAxisSelect.addEventListener('change', () => { closeSteelDetails(); updateApp(); });

  zFocusSlider.addEventListener('input', () => {
    const zn = parseInt(zFocusSlider.value) / 1000;
    if (renderer3d) { renderer3d.setZFocus(zn); }
    updateZFocusReadout();
  });

  // --- INIT START ---
  initChart();
  updateApp();
});
