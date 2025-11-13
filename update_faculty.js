const fetch = require('node-fetch');

async function updateFaculty() {
  try {
    // Update faculty user 2 (satyabratha)
    const response1 = await fetch('http://localhost:3006/api/users/2', {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        department_id: 'd1'
      })
    });
    
    console.log('Update faculty 2 response:', response1.status);
    
    // Update faculty user 5 (abdul rehman)
    const response2 = await fetch('http://localhost:3006/api/users/5', {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        department_id: 'd1'
      })
    });
    
    console.log('Update faculty 5 response:', response2.status);
    
    console.log('Faculty users updated successfully');
  } catch (error) {
    console.error('Error updating faculty users:', error);
  }
}

updateFaculty();