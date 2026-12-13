// Default sample road reports shown when the app loads for the first time
export const initialReports = [
  // Sample 1: Open pothole report
  {
    id: 1,
    title: 'Deep pothole near bus stop',
    category: 'Pothole',
    location: '4th Ave & Pine St, Seattle, WA (47.6101, -122.3374)',
    notes: 'Wide asphalt crater slowing commuters and transit buses during peak hours.',
    photo: '',
    reporterName: 'Emily Carter',
    reporterEmail: 'emily.carter@example.com',
    resolved: false,
  },
  // Sample 2: Resolved broken streetlight report
  {
    id: 2,
    title: 'Streetlight out on park path',
    category: 'Broken Streetlight',
    location: 'Lakeside Drive, Austin, TX (30.2672, -97.7431)',
    notes: 'Three consecutive poles unlit along the evening pedestrian walkway.',
    photo: '',
    reporterName: 'Marcus Johnson',
    reporterEmail: 'marcus.johnson@example.com',
    resolved: true,
  },
  // Sample 3: Open flooded street report
  {
    id: 3,
    title: 'Stormwater pooling at intersection',
    category: 'Flooded Street',
    location: 'Wacker Dr & Clark St, Chicago, IL (41.8868, -87.6306)',
    notes: 'Scheduled storm drain clearing after heavy rainfall.',
    photo: '',
    reporterName: 'Jordan Taylor',
    reporterEmail: 'jordan.taylor@example.com',
    resolved: false,
  },
];
