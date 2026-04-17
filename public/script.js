const issueForm = document.getElementById('issueForm');
const issueList = document.getElementById('issueList');
const roleSelector = document.getElementById('roleSelector');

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
    const currentRole = roleSelector.value;
    const response = await fetch('http://localhost:3000/api/issues');
    const data = await response.json();
    
    issueList.innerHTML = data.map(issue => `
        <div class="issue-item">
            <div>
                <strong>[${issue.category}]</strong>
                <p>${issue.description}</p>
                <small>Assigned to: ${issue.assignedTo}</small>
            </div>
            <div class="action-area">
                <span class="status-badge">${issue.status}</span>
                ${currentRole === 'admin' && issue.status !== 'Resolved' ? 
                    `<button onclick="updateStatus(${issue.id}, 'Resolved')">Mark Resolved</button>` 
                    : ''}
            </div>
        </div>
    `).join('');
}

// Function for Admin to update status
async function updateStatus(id, newStatus) {
    const response = await fetch(`http://localhost:3000/api/issues/${id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ 
            status: newStatus,
            role: 'admin' // In a real app, this comes from a Secure Token/Session
        })
    });

    if (response.ok) {
        fetchIssues(); // Refresh the list to show "Resolved"
    } else {
        alert("Action failed: Check authority.");
    }
}

roleSelector.addEventListener('change', fetchIssues);

// Initial load
fetchIssues();