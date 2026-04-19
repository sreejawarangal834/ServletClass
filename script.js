// Simulate servlet functionality for static deployment
class ServletSimulator {
    constructor() {
        this.students = [];
    }

    handleRegistration(name, email) {
        // Simulate database insertion
        const student = {
            id: Date.now(),
            name: name,
            email: email,
            timestamp: new Date().toISOString()
        };
        
        this.students.push(student);
        
        // Store in localStorage for persistence
        localStorage.setItem('students', JSON.stringify(this.students));
        
        return {
            success: true,
            message: 'Data inserted successfully',
            student: student
        };
    }

    getAllStudents() {
        const stored = localStorage.getItem('students');
        return stored ? JSON.parse(stored) : [];
    }
}

// Initialize servlet simulator
const servlet = new ServletSimulator();

// Handle form submission
document.addEventListener('DOMContentLoaded', function() {
    const form = document.querySelector('form');
    if (form) {
        form.addEventListener('submit', function(e) {
            e.preventDefault();
            
            const name = document.querySelector('input[name="name"]').value;
            const email = document.querySelector('input[name="email"]').value;
            
            const result = servlet.handleRegistration(name, email);
            
            // Display result
            const messageDiv = document.createElement('div');
            messageDiv.style.cssText = 'padding: 10px; margin: 10px 0; border-radius: 5px; background: #d4edda; color: #155724; border: 1px solid #c3e6cb;';
            messageDiv.textContent = result.message;
            
            form.parentNode.insertBefore(messageDiv, form.nextSibling);
            
            // Clear form
            form.reset();
            
            // Show registered students
            showStudents();
            
            // Remove message after 3 seconds
            setTimeout(() => messageDiv.remove(), 3000);
        });
    }
    
    // Show existing students on load
    showStudents();
});

function showStudents() {
    const students = servlet.getAllStudents();
    let studentsDiv = document.getElementById('students');
    
    if (!studentsDiv) {
        studentsDiv = document.createElement('div');
        studentsDiv.id = 'students';
        studentsDiv.style.cssText = 'margin-top: 20px; padding: 15px; background: #f8f9fa; border-radius: 5px;';
        document.querySelector('.container').appendChild(studentsDiv);
    }
    
    if (students.length > 0) {
        studentsDiv.innerHTML = `
            <h3>Registered Students (${students.length})</h3>
            <table style="width: 100%; border-collapse: collapse;">
                <thead>
                    <tr style="background: #e9ecef;">
                        <th style="padding: 8px; text-align: left; border: 1px solid #dee2e6;">Name</th>
                        <th style="padding: 8px; text-align: left; border: 1px solid #dee2e6;">Email</th>
                        <th style="padding: 8px; text-align: left; border: 1px solid #dee2e6;">Registered</th>
                    </tr>
                </thead>
                <tbody>
                    ${students.map(s => `
                        <tr>
                            <td style="padding: 8px; border: 1px solid #dee2e6;">${s.name}</td>
                            <td style="padding: 8px; border: 1px solid #dee2e6;">${s.email}</td>
                            <td style="padding: 8px; border: 1px solid #dee2e6;">${new Date(s.timestamp).toLocaleString()}</td>
                        </tr>
                    `).join('')}
                </tbody>
            </table>
        `;
    } else {
        studentsDiv.innerHTML = '<p>No students registered yet.</p>';
    }
}
