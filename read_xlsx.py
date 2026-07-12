import zipfile
import xml.etree.ElementTree as ET
import os
import json

file_path = "/Users/giraffe/Downloads/Knife Steel Attributes (Data mostly from knifesteelnerds.com).xlsx"

def parse_xlsx(path):
    if not os.path.exists(path):
        print(f"File not found: {path}")
        return
    
    with zipfile.ZipFile(path) as z:
        # Load shared strings
        shared_strings = []
        if "xl/sharedStrings.xml" in z.namelist():
            strings_xml = z.read("xl/sharedStrings.xml")
            root = ET.fromstring(strings_xml)
            ns = {'ns': 'http://schemas.openxmlformats.org/spreadsheetml/2006/main'}
            for si in root.findall('ns:si', ns):
                t_elements = si.findall('.//ns:t', ns)
                val = "".join([t.text for t in t_elements if t.text is not None])
                shared_strings.append(val)
        
        # Load sheet1
        sheet_xml = z.read("xl/worksheets/sheet1.xml")
        root = ET.fromstring(sheet_xml)
        ns = {'ns': 'http://schemas.openxmlformats.org/spreadsheetml/2006/main'}
        
        rows = []
        for row in root.findall('.//ns:row', ns):
            row_data = {}
            for c in row.findall('ns:c', ns):
                cell_ref = c.attrib.get('r')
                col_letter = ''.join([char for char in cell_ref if char.isalpha()])
                cell_type = c.attrib.get('t')
                val_el = c.find('ns:v', ns)
                val = val_el.text if val_el is not None else None
                
                if val is not None:
                    if cell_type == 's':
                        val = shared_strings[int(val)]
                    elif val.replace('.', '', 1).isdigit():
                        val = float(val) if '.' in val else int(val)
                row_data[col_letter] = val
            rows.append(row_data)
            
        return rows

rows = parse_xlsx(file_path)
if rows:
    # Convert list of rows to dictionary list using headers
    header = rows[0]
    col_mapping = {
        'A': 'steel',
        'B': 'toughness',
        'C': 'edge_retention',
        'D': 'corrosion_resistance',
        'E': 'average',
        'F': 'stdev',
        'G': 'balance',
        'H': 'type'
    }
    
    cleaned_data = []
    for r in rows[1:]:
        # Skip empty rows
        if not r.get('A'):
            continue
        item = {}
        for col_letter, key in col_mapping.items():
            val = r.get(col_letter)
            item[key] = val
        cleaned_data.append(item)
        
    with open("raw_steels.json", "w") as f:
        json.dump(cleaned_data, f, indent=2)
    print(f"Dumped {len(cleaned_data)} steels to raw_steels.json")
