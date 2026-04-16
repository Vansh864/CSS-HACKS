const issueForm = document.getElementById('issueForm');
const issueList = document.getElementById('issueList');

// 1. Function to Submit a Complaint
issueForm.addEventListener('submit', async (e) => {
    e.preventDefault();

    const complaintData = {
        category: document.getElementById('category').value,
        description: document.getElementById('description').value,
        status: 'Pending',
        timestamp: new Date().toLocaleString()
    };

    console.log(complaintData);

    try {
        const response = await fetch('http://localhost:3000/api/issues', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(complaintData)
        });

        if (response.ok) {
            alert('Complaint Submitted Successfully!');
            issueForm.reset();
            fetchIssues(); // Refresh the list
        }
    } catch (error) {
        console.error('Error submitting issue:', error);
    }
});

// 2. Function to Get all complaints from Server
async function fetchIssues() {
    try {
        const response = await fetch('http://localhost:3000/api/issues');
        const data = await response.json();
        
        issueList.innerHTML = data.map(issue => `
            <div class="issue-item">
                <div>
                    <strong>${issue.category}</strong>
                    <p>${issue.description}</p>
                </div>
                <span class="status-badge">${issue.status}</span>
            </div>
        `).join('');
    } catch (error) {
        issueList.innerHTML = '<p>Connect to server to see issues.</p>';
    }
}

// Initial load
fetchIssues();