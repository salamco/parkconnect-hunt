/* ===== Hunt Generator Engine ===== */

const HuntGenerator = {
  // Activity types for stations
  activityTypes: ['Count', 'Observe', 'Sketch', 'Compare', 'Write', 'Measure', 'Collect', 'Listen', 'Photograph', 'Discuss'],

  // Environmental themes
  themes: {
    biodiversity: { label: 'Biodiversity', icon: '🦋', color: '#16a34a' },
    water: { label: 'Water & Wetlands', icon: '💧', color: '#0ea5e9' },
    climate: { label: 'Climate & Weather', icon: '🌡️', color: '#f59e0b' },
    soil: { label: 'Soil & Geology', icon: '🪨', color: '#92400e' },
    trees: { label: 'Trees & Forests', icon: '🌳', color: '#15803d' },
    wildlife: { label: 'Wildlife', icon: '🐾', color: '#7c3aed' },
    pollution: { label: 'Pollution & Waste', icon: '♻️', color: '#dc2626' },
    heritage: { label: 'Cultural Heritage', icon: '🏛️', color: '#9333ea' },
    energy: { label: 'Energy & Resources', icon: '⚡', color: '#ea580c' },
    food: { label: 'Food & Agriculture', icon: '🌾', color: '#65a30d' }
  },

  // Station name templates per theme
  stationNames: {
    biodiversity: ['Insect Investigation Point', 'Pollinator Patrol', 'Habitat Hotspot', 'Species Spotter', 'Biodiversity Census', 'Bug Safari Station', 'Ecosystem Explorer'],
    water: ['Stream Study Point', 'Water Quality Lab', 'Rainfall Gauge Station', 'Puddle Patrol', 'Aquatic Life Check', 'Drainage Detective', 'Water Cycle Watch'],
    climate: ['Weather Watch Tower', 'Temperature Track', 'Cloud Reading Post', 'Wind Direction Point', 'Microclimate Station', 'Sun Angle Lab', 'Shadow Study Point'],
    soil: ['Soil Sample Station', 'Rock & Mineral Point', 'Earthworm Count', 'Erosion Evidence', 'Composting Corner', 'Ground Layer Lab', 'Geological Viewpoint'],
    trees: ['Tree Ring Reader', 'Canopy Survey Point', 'Bark Rubbing Station', 'Leaf Identification Lab', 'Tree Health Check', 'Old Growth Guardian', 'Seed & Fruit Station'],
    wildlife: ['Bird Listening Post', 'Animal Track Station', 'Nest & Den Finder', 'Feather & Fur Lab', 'Wildlife Camera Point', 'Food Chain Station', 'Migration Watch'],
    pollution: ['Litter Audit Point', 'Air Quality Check', 'Noise Level Station', 'Plastic Patrol', 'Recycling Station', 'Clean-Up Challenge', 'Waste Classification Lab'],
    heritage: ['Heritage Story Point', 'Cultural Landmark', 'History Trail Station', 'Community Memory Spot', 'Architecture Watch', 'Living History Lab', 'Tradition Trail Stop'],
    energy: ['Solar Spot Check', 'Energy Audit Point', 'Resource Tracker', 'Carbon Footprint Station', 'Renewable Discovery', 'Conservation Challenge', 'Green Energy Lab'],
    food: ['Edible Plant Station', 'Garden Inspection', 'Pollinator & Food Link', 'Composting Lab', 'Farm-to-Fork Trail', 'Seed Bank Station', 'Growing Challenge']
  },

  // Task templates per activity type
  taskTemplates: {
    Count: [
      'Count the number of {subject} you can find within 5 metres of this marker.',
      'How many different species of {subject} can you identify here?',
      'Tally the {subject} visible from this spot in 2 minutes.'
    ],
    Observe: [
      'Spend 2 minutes observing the {subject} here. Note three things you notice.',
      'Look carefully at the {subject}. What patterns can you see?',
      'Observe the {subject} from different angles. Draw or describe what changes.'
    ],
    Sketch: [
      'Make a detailed sketch of the {subject} you find at this station.',
      'Draw a map of this area showing where {subject} are located.',
      'Create a labelled diagram of the {subject} you see here.'
    ],
    Compare: [
      'Compare two examples of {subject} at this station. What is similar and different?',
      'How does the {subject} here differ from the one at the previous station?',
      'Find two contrasting examples of {subject} and explain why they differ.'
    ],
    Write: [
      'Write a short paragraph explaining why {subject} are important in this ecosystem.',
      'Create a fact file about the {subject} you find here.',
      'Write three questions you would ask a scientist about {subject}.'
    ],
    Measure: [
      'Measure the {subject} using the tools provided. Record your data.',
      'Estimate, then measure the actual size of the {subject}.',
      'Take measurements of three examples of {subject} and calculate the average.'
    ],
    Collect: [
      'Carefully collect a sample of {subject} (only fallen/loose items). Label it.',
      'Gather three different examples of {subject} to compare later.',
      'Create a mini collection of {subject} from this area. Photograph each item.'
    ],
    Listen: [
      'Stand quietly for 2 minutes. How many different {subject} sounds can you hear?',
      'Close your eyes and listen. Describe the {subject} sounds around you.',
      'Record the {subject} sounds you hear and try to identify each one.'
    ],
    Photograph: [
      'Take three photographs of {subject} from different distances.',
      'Photograph the best example of {subject} you can find here.',
      'Create a photo series showing different stages of {subject}.'
    ],
    Discuss: [
      'Discuss as a group: Why are {subject} important for this park?',
      'Have a 3-minute discussion: What would happen if {subject} disappeared?',
      'Share your ideas about how to protect {subject} in this area.'
    ]
  },

  // Subjects per theme
  subjects: {
    biodiversity: ['wildflowers', 'insects', 'plant species', 'organisms', 'lichen', 'fungi', 'mosses'],
    water: ['water features', 'aquatic plants', 'drainage patterns', 'puddle life', 'streams', 'water sources'],
    climate: ['weather patterns', 'temperature variations', 'wind patterns', 'cloud formations', 'shadows', 'sun exposure'],
    soil: ['soil types', 'rocks', 'earthworms', 'leaf litter', 'soil layers', 'mineral deposits'],
    trees: ['tree species', 'leaves', 'bark patterns', 'tree rings', 'seeds', 'branches', 'root systems'],
    wildlife: ['birds', 'animal tracks', 'nests', 'habitats', 'feeding signs', 'wildlife corridors'],
    pollution: ['litter items', 'waste types', 'pollution signs', 'recyclable materials', 'plastic waste'],
    heritage: ['historical features', 'architectural elements', 'cultural markers', 'old structures', 'landmarks'],
    energy: ['energy sources', 'solar exposure', 'natural resources', 'renewable features', 'conservation signs'],
    food: ['edible plants', 'pollinators', 'garden plants', 'food-related features', 'growing conditions']
  },

  /**
   * Generate a complete treasure hunt
   */
  generate(config) {
    const {
      name = 'My Treasure Hunt',
      park = null,
      useCase = 'school',
      themes: selectedThemes = ['biodiversity', 'trees'],
      ageGroup = '8-12',
      groupSize = '15-25',
      duration = 60,
      difficulty = 'medium',
      numStations = 6,
      language = 'en',
      organisation = '',
      contactEmail = '',
      notes = ''
    } = config;

    const stations = this.generateStations(numStations, selectedThemes, difficulty, ageGroup);
    const tone = difficulty === 'easy' ? 'Playful' : difficulty === 'hard' ? 'Academic' : 'Educational';
    const pace = duration <= 45 ? 'Quick' : duration <= 90 ? 'Moderate' : 'Leisurely';

    return {
      name,
      park: park ? PARKS.find(p => p.id === park) : null,
      useCase,
      themes: selectedThemes.map(t => this.themes[t]),
      ageGroup,
      groupSize,
      duration: `${duration} min`,
      difficulty,
      numStations,
      tone,
      pace,
      stations,
      language,
      organisation,
      contactEmail,
      notes,
      generatedAt: new Date().toISOString()
    };
  },

  /**
   * Generate stations for the hunt
   */
  generateStations(count, selectedThemes, difficulty, ageGroup) {
    const stations = [];
    const usedNames = new Set();

    for (let i = 0; i < count; i++) {
      const themeKey = selectedThemes[i % selectedThemes.length];
      const theme = this.themes[themeKey];
      const names = this.stationNames[themeKey];

      let stationName;
      do {
        stationName = names[Math.floor(Math.random() * names.length)];
      } while (usedNames.has(stationName) && usedNames.size < names.length);
      usedNames.add(stationName);

      // Pick activity types
      const actTypes = this.activityTypes.sort(() => Math.random() - 0.5).slice(0, 2 + (difficulty === 'hard' ? 1 : 0));
      const subjects = this.subjects[themeKey];
      const subject = subjects[Math.floor(Math.random() * subjects.length)];

      // Generate tasks
      const tasks = actTypes.map(type => {
        const templates = this.taskTemplates[type];
        const template = templates[Math.floor(Math.random() * templates.length)];
        return { type, task: template.replace('{subject}', subject) };
      });

      // Distance from previous
      const distance = i === 0 ? 0 : Math.round((Math.random() * 150 + 30));

      stations.push({
        number: i + 1,
        name: stationName,
        theme: theme.label,
        themeIcon: theme.icon,
        activityTypes: actTypes,
        tasks,
        distance,
        timeEstimate: difficulty === 'easy' ? '5-7 min' : difficulty === 'hard' ? '10-15 min' : '8-12 min',
        tips: this.getStationTip(themeKey, ageGroup)
      });
    }
    return stations;
  },

  getStationTip(themeKey, ageGroup) {
    const tips = {
      biodiversity: 'Remind students to observe without disturbing wildlife.',
      water: 'Ensure supervision near any water features.',
      climate: 'Best done on a partly cloudy day for weather variation.',
      soil: 'Bring hand sanitiser for after handling soil samples.',
      trees: 'Look for fallen items on the ground rather than picking from trees.',
      wildlife: 'Stay quiet and patient – wildlife rewards those who wait.',
      pollution: 'Provide gloves if students will handle litter.',
      heritage: 'Encourage respectful observation of historical features.',
      energy: 'Compare shaded vs sunlit areas for temperature differences.',
      food: 'Never eat anything unless a qualified person confirms it is safe.'
    };
    return tips[themeKey] || '';
  },

  /**
   * Generate PDF content
   */
  async downloadPDF(hunt) {
    const content = this.buildPrintContent(hunt);
    const printWindow = window.open('', '_blank');
    printWindow.document.write(content);
    printWindow.document.close();
    printWindow.onload = () => { printWindow.print(); };
  },

  /**
   * Generate Word-compatible content
   */
  async downloadWord(hunt) {
    const content = this.buildWordContent(hunt);
    const blob = new Blob([content], { type: 'application/vnd.ms-word;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${hunt.name.replace(/[^a-z0-9]/gi, '_')}_treasure_hunt.doc`;
    a.click();
    URL.revokeObjectURL(url);
  },

  buildPrintContent(hunt) {
    const parkName = hunt.park ? hunt.park.name : 'Custom Location';
    const themesList = hunt.themes.map(t => `${t.icon} ${t.label}`).join(' · ');
    return `<!DOCTYPE html><html><head><meta charset="utf-8"><title>${hunt.name}</title>
<style>
*{box-sizing:border-box;margin:0;padding:0}body{font-family:'Segoe UI',system-ui,sans-serif;color:#1a1a1a;padding:40px;line-height:1.6}
.header{text-align:center;margin-bottom:32px;padding-bottom:20px;border-bottom:3px solid #2E6047}
h1{font-size:28px;color:#2E6047;margin-bottom:4px}
.subtitle{color:#666;font-size:14px}
.meta{display:grid;grid-template-columns:repeat(4,1fr);gap:12px;margin:20px 0;padding:16px;background:#f5f5f5;border-radius:8px}
.meta-item{text-align:center}.meta-label{font-size:11px;color:#999;text-transform:uppercase}.meta-value{font-weight:600;font-size:14px}
.themes{margin:12px 0;font-size:14px;color:#2E6047}
.station{page-break-inside:avoid;border:1px solid #ddd;border-radius:8px;padding:20px;margin:16px 0}
.station-head{display:flex;justify-content:space-between;align-items:center;margin-bottom:8px}
.station-num{background:#2E6047;color:white;padding:2px 10px;border-radius:12px;font-size:12px}
.station h3{font-size:16px;color:#2E6047;margin-bottom:4px}
.station-dist{font-size:12px;color:#999}
.task{background:#f9f9f9;padding:10px;border-radius:6px;margin:8px 0;font-size:13px}
.task-type{display:inline-block;background:#e8f5ee;color:#2E6047;padding:1px 8px;border-radius:10px;font-size:11px;font-weight:600;margin-right:6px}
.tip{font-size:12px;color:#888;font-style:italic;margin-top:8px}
.footer{text-align:center;margin-top:32px;padding-top:16px;border-top:2px solid #eee;font-size:11px;color:#999}
@media print{body{padding:20px}.station{break-inside:avoid}}
</style></head><body>
${hunt.park && hunt.park.images && hunt.park.images.length > 0 ? `<div style="text-align:center;margin-bottom:20px"><img src="${hunt.park.images[0]}" style="max-width:100%;height:200px;object-fit:cover;border-radius:12px" onerror="this.style.display='none'"></div>` : ''}
<div class="header"><h1>${hunt.name}</h1><p class="subtitle">📍 ${parkName}${hunt.park ? ` · ${hunt.park.city}, ${hunt.park.country}` : ''} · ${hunt.duration} · ${hunt.numStations} Stations</p></div>
<div class="meta">
<div class="meta-item"><div class="meta-label">Duration</div><div class="meta-value">${hunt.duration}</div></div>
<div class="meta-item"><div class="meta-label">Stations</div><div class="meta-value">${hunt.numStations}</div></div>
<div class="meta-item"><div class="meta-label">Pace</div><div class="meta-value">${hunt.pace}</div></div>
<div class="meta-item"><div class="meta-label">Tone</div><div class="meta-value">${hunt.tone}</div></div>
</div>
<div class="themes"><strong>Themes:</strong> ${themesList}</div>
${hunt.stations.map(s => `
<div class="station">
<div class="station-head"><span class="station-num">Station ${s.number}</span><span>${s.activityTypes.map(t=>`<span class="task-type">${t}</span>`).join('')}</span></div>
<h3>${s.name}</h3>
${s.distance ? `<div class="station-dist">📍 ${s.distance}m from previous station</div>` : '<div class="station-dist">📍 Starting point</div>'}
${s.tasks.map(t => `<div class="task"><span class="task-type">${t.type}</span> ${t.task}</div>`).join('')}
${s.tips ? `<div class="tip">💡 ${s.tips}</div>` : ''}
</div>`).join('')}
<div class="footer">Generated by ParkConnect Treasure Hunt Builder · parkconnect.eu<br>CC BY-NC-SA 4.0 · Co-funded by the European Union</div>
</body></html>`;
  },

  buildWordContent(hunt) {
    const parkName = hunt.park ? hunt.park.name : 'Custom Location';
    const themesList = hunt.themes.map(t => `${t.icon} ${t.label}`).join(', ');
    return `<html xmlns:o="urn:schemas-microsoft-com:office:office" xmlns:w="urn:schemas-microsoft-com:office:word" xmlns="http://www.w3.org/TR/REC-html40">
<head><meta charset="utf-8"><title>${hunt.name}</title>
<style>body{font-family:'Calibri',sans-serif;color:#333;padding:20px;line-height:1.6}
h1{color:#2E6047;font-size:24pt;text-align:center;margin-bottom:4pt}
.subtitle{text-align:center;color:#666;font-size:11pt;margin-bottom:20pt}
table{width:100%;border-collapse:collapse;margin:12pt 0}
td{padding:6pt 10pt;border:1pt solid #ddd}
.station{margin:14pt 0;padding:12pt;border:1pt solid #ccc}
.station h3{color:#2E6047;font-size:14pt;margin:0 0 4pt}
.task{background:#f5f5f5;padding:6pt 10pt;margin:4pt 0;font-size:10pt}
.tip{color:#888;font-style:italic;font-size:9pt;margin-top:6pt}
.footer{text-align:center;margin-top:20pt;font-size:8pt;color:#999;border-top:1pt solid #eee;padding-top:10pt}
</style></head><body>
<div style="background:#2E6047;color:white;text-align:center;padding:20pt 10pt;margin:-20px -20px 20px;border-radius:0">
<h1 style="color:white;margin-bottom:4pt">${hunt.name}</h1>
<p style="color:#c8e6d4;font-size:12pt;margin:0">📍 ${parkName}${hunt.park ? ` · ${hunt.park.city}, ${hunt.park.country}` : ''}</p>
</div>
<table><tr><td><strong>Duration:</strong> ${hunt.duration}</td><td><strong>Stations:</strong> ${hunt.numStations}</td><td><strong>Pace:</strong> ${hunt.pace}</td><td><strong>Tone:</strong> ${hunt.tone}</td></tr>
<tr><td colspan="4"><strong>Themes:</strong> ${themesList}</td></tr>
${hunt.organisation ? `<tr><td colspan="2"><strong>Organisation:</strong> ${hunt.organisation}</td><td colspan="2"><strong>Contact:</strong> ${hunt.contactEmail}</td></tr>` : ''}
</table>
${hunt.stations.map(s => `
<div class="station">
<h3>Station ${s.number}: ${s.name}</h3>
<p><strong>Theme:</strong> ${s.theme} · <strong>Activities:</strong> ${s.activityTypes.join(', ')} · <strong>Time:</strong> ${s.timeEstimate}${s.distance ? ` · <strong>Distance:</strong> ${s.distance}m from previous` : ' · Starting point'}</p>
${s.tasks.map(t => `<div class="task"><strong>${t.type}:</strong> ${t.task}</div>`).join('')}
${s.tips ? `<p class="tip">Tip: ${s.tips}</p>` : ''}
</div>`).join('')}
${hunt.notes ? `<p><strong>Additional notes:</strong> ${hunt.notes}</p>` : ''}
<div class="footer">Generated by ParkConnect Treasure Hunt Builder · parkconnect.eu<br>CC BY-NC-SA 4.0 · Co-funded by the European Union</div>
</body></html>`;
  }
};
