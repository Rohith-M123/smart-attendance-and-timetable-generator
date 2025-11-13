// This script will trigger timetable generation by calling the mock API service
const { timetableApiService } = require('./services/mockApi.ts');

async function generateTimetable() {
  try {
    console.log('Generating new timetable...');
    const timetable = await timetableApiService.generateTimetable();
    console.log('Timetable generated successfully!');
    console.log(`Created ${timetable.length} timetable entries`);
    
    // Check if entries have department IDs
    const entriesWithDepartments = timetable.filter(entry => entry.department_id);
    console.log(`Entries with department IDs: ${entriesWithDepartments.length}`);
    
    if (entriesWithDepartments.length > 0) {
      console.log('Sample entry with department:', entriesWithDepartments[0]);
    }
  } catch (error) {
    console.error('Error generating timetable:', error);
  }
}

generateTimetable();