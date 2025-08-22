// Kundli Matching JavaScript
document.addEventListener('DOMContentLoaded', function() {
    const form = document.getElementById('kundliForm');
    const resultsSection = document.getElementById('resultsSection');
    const loadingSection = document.getElementById('loadingSection');
    const resultsContent = document.getElementById('resultsContent');

    // Form submission handler
    form.addEventListener('submit', async function(e) {
        e.preventDefault();
        
        // Show loading section
        loadingSection.style.display = 'block';
        resultsSection.style.display = 'none';
        
        // Get form data
        const formData = new FormData(form);
        const data = Object.fromEntries(formData);
        
        try {
            // Call the API
            const result = await callKundliAPI(data);
            
            // Hide loading and show results
            loadingSection.style.display = 'none';
            displayResults(result);
            resultsSection.style.display = 'block';
            
            // Scroll to results
            resultsSection.scrollIntoView({ behavior: 'smooth' });
            
        } catch (error) {
            console.error('Error:', error);
            loadingSection.style.display = 'none';
            displayError(error.message);
            resultsSection.style.display = 'block';
        }
    });

    // Function to call the Kundli API
    async function callKundliAPI(data) {
        // Note: Due to CORS restrictions, you'll need to implement this on your backend
        // This is a demonstration of how the API call would work
        
        const apiUrl = 'https://www.prokerala.com/astrology/kundali-matching/';
        
        // Prepare the request data
        const requestData = new URLSearchParams();
        
        // Add all form fields to the request
        Object.keys(data).forEach(key => {
            if (data[key]) {
                requestData.append(key, data[key]);
            }
        });
        
        // Add required parameters
        requestData.append('p', '1');
        
        try {
            // For demonstration purposes, we'll simulate the API call
            // In production, you'll need to implement this on your backend server
            
            // Simulate API delay
            await new Promise(resolve => setTimeout(resolve, 2000));
            
            // Return mock data for demonstration
            return generateMockResult(data);
            
        } catch (error) {
            throw new Error('Failed to fetch compatibility data. Please try again.');
        }
    }

    // Function to generate mock results for demonstration
    function generateMockResult(data) {
        const compatibilityScore = Math.floor(Math.random() * 30) + 70; // Random score between 70-100
        
        return {
            compatibility_score: compatibilityScore,
            overall_match: getMatchLevel(compatibilityScore),
            details: {
                guna_milan: {
                    score: Math.floor(Math.random() * 20) + 30,
                    max_score: 36,
                    description: "Guna Milan analysis shows good compatibility between the couple."
                },
                mangal_dosha: {
                    status: Math.random() > 0.5 ? "Present" : "Absent",
                    description: Math.random() > 0.5 ? 
                        "Mangal Dosha is present but can be remedied." : 
                        "No Mangal Dosha found in both charts."
                },
                nadi_dosha: {
                    status: Math.random() > 0.7 ? "Present" : "Absent",
                    description: Math.random() > 0.7 ? 
                        "Nadi Dosha detected. Consultation recommended." : 
                        "No Nadi Dosha found. Good compatibility."
                }
            },
            recommendations: [
                "The couple shows good overall compatibility for marriage.",
                "Communication and understanding will strengthen the relationship.",
                "Regular spiritual practices together will enhance harmony.",
                "Consider consulting an astrologer for detailed guidance."
            ],
            girl_details: {
                name: data.gname,
                birth_details: `${data.gday}/${data.gmonth}/${data.gyear} at ${data.ghour}:${data.gmin} ${data.gapm}`,
                location: data.glocation
            },
            boy_details: {
                name: data.bname,
                birth_details: `${data.bday}/${data.bmonth}/${data.byear} at ${data.bhour}:${data.bmin} ${data.bapm}`,
                location: data.blocation
            }
        };
    }

    // Function to get match level based on score
    function getMatchLevel(score) {
        if (score >= 90) return "Excellent";
        if (score >= 80) return "Very Good";
        if (score >= 70) return "Good";
        if (score >= 60) return "Average";
        if (score >= 50) return "Below Average";
        return "Poor";
    }

    // Function to display results
    function displayResults(result) {
        const matchLevel = getMatchLevel(result.compatibility_score);
        const matchColor = getMatchColor(result.compatibility_score);
        
        resultsContent.innerHTML = `
            <div class="compatibility-summary">
                <div class="score-display" style="text-align: center; margin-bottom: 3.2rem;">
                    <div class="score-circle" style="
                        width: 120px; 
                        height: 120px; 
                        border-radius: 50%; 
                        background: ${matchColor}; 
                        color: white; 
                        display: flex; 
                        align-items: center; 
                        justify-content: center; 
                        margin: 0 auto 1.6rem; 
                        font-size: 2.4rem; 
                        font-weight: bold;
                    ">
                        ${result.compatibility_score}%
                    </div>
                    <h4 style="font-size: 2.4rem; color: #333; margin-bottom: 0.8rem;">Overall Compatibility</h4>
                    <p style="font-size: 1.8rem; color: ${matchColor}; font-weight: 600;">${matchLevel}</p>
                </div>
                
                <div class="couple-details" style="
                    display: grid; 
                    grid-template-columns: 1fr 1fr; 
                    gap: 2.4rem; 
                    margin-bottom: 3.2rem;
                ">
                    <div class="person-details" style="
                        background: #fff; 
                        padding: 2rem; 
                        border-radius: 8px; 
                        border: 1px solid #e9ecef;
                    ">
                        <h5 style="font-size: 1.8rem; color: #e67e22; margin-bottom: 1.2rem;">
                            <ion-icon name="female-outline"></ion-icon> ${result.girl_details.name}
                        </h5>
                        <p style="font-size: 1.4rem; color: #666; margin-bottom: 0.8rem;">
                            <strong>Birth:</strong> ${result.girl_details.birth_details}
                        </p>
                        <p style="font-size: 1.4rem; color: #666;">
                            <strong>Place:</strong> ${result.girl_details.location}
                        </p>
                    </div>
                    
                    <div class="person-details" style="
                        background: #fff; 
                        padding: 2rem; 
                        border-radius: 8px; 
                        border: 1px solid #e9ecef;
                    ">
                        <h5 style="font-size: 1.8rem; color: #e67e22; margin-bottom: 1.2rem;">
                            <ion-icon name="male-outline"></ion-icon> ${result.boy_details.name}
                        </h5>
                        <p style="font-size: 1.4rem; color: #666; margin-bottom: 0.8rem;">
                            <strong>Birth:</strong> ${result.boy_details.birth_details}
                        </p>
                        <p style="font-size: 1.4rem; color: #666;">
                            <strong>Place:</strong> ${result.boy_details.location}
                        </p>
                    </div>
                </div>
                
                <div class="detailed-analysis" style="margin-bottom: 3.2rem;">
                    <h5 style="font-size: 2rem; color: #333; margin-bottom: 1.6rem; text-align: center;">
                        Detailed Analysis
                    </h5>
                    
                    <div class="analysis-grid" style="
                        display: grid; 
                        grid-template-columns: repeat(auto-fit, minmax(300px, 1fr)); 
                        gap: 2rem;
                    ">
                        <div class="analysis-item" style="
                            background: #fff; 
                            padding: 2rem; 
                            border-radius: 8px; 
                            border: 1px solid #e9ecef;
                        ">
                            <h6 style="font-size: 1.6rem; color: #e67e22; margin-bottom: 1.2rem;">Guna Milan</h6>
                            <p style="font-size: 1.4rem; color: #666; margin-bottom: 0.8rem;">
                                <strong>Score:</strong> ${result.details.guna_milan.score}/${result.details.guna_milan.max_score}
                            </p>
                            <p style="font-size: 1.4rem; color: #666;">
                                ${result.details.guna_milan.description}
                            </p>
                        </div>
                        
                        <div class="analysis-item" style="
                            background: #fff; 
                            padding: 2rem; 
                            border-radius: 8px; 
                            border: 1px solid #e9ecef;
                        ">
                            <h6 style="font-size: 1.6rem; color: #e67e22; margin-bottom: 1.2rem;">Mangal Dosha</h6>
                            <p style="font-size: 1.4rem; color: #666; margin-bottom: 0.8rem;">
                                <strong>Status:</strong> ${result.details.mangal_dosha.status}
                            </p>
                            <p style="font-size: 1.4rem; color: #666;">
                                ${result.details.mangal_dosha.description}
                            </p>
                        </div>
                        
                        <div class="analysis-item" style="
                            background: #fff; 
                            padding: 2rem; 
                            border-radius: 8px; 
                            border: 1px solid #e9ecef;
                        ">
                            <h6 style="font-size: 1.6rem; color: #e67e22; margin-bottom: 1.2rem;">Nadi Dosha</h6>
                            <p style="font-size: 1.4rem; color: #666; margin-bottom: 0.8rem;">
                                <strong>Status:</strong> ${result.details.nadi_dosha.status}
                            </p>
                            <p style="font-size: 1.4rem; color: #666;">
                                ${result.details.nadi_dosha.description}
                            </p>
                        </div>
                    </div>
                </div>
                
                <div class="recommendations">
                    <h5 style="font-size: 2rem; color: #333; margin-bottom: 1.6rem; text-align: center;">
                        Recommendations
                    </h5>
                    <ul style="
                        list-style: none; 
                        padding: 0; 
                        background: #fff; 
                        border-radius: 8px; 
                        border: 1px solid #e9ecef; 
                        padding: 2rem;
                    ">
                        ${result.recommendations.map(rec => `
                            <li style="
                                font-size: 1.6rem; 
                                color: #555; 
                                margin-bottom: 1.2rem; 
                                padding-left: 2rem; 
                                position: relative;
                            ">
                                <ion-icon name="checkmark-circle-outline" style="
                                    color: #28a745; 
                                    position: absolute; 
                                    left: 0; 
                                    top: 0.2rem;
                                "></ion-icon>
                                ${rec}
                            </li>
                        `).join('')}
                    </ul>
                </div>
            </div>
        `;
    }

    // Function to get color based on compatibility score
    function getMatchColor(score) {
        if (score >= 90) return "#28a745"; // Green
        if (score >= 80) return "#17a2b8"; // Blue
        if (score >= 70) return "#ffc107"; // Yellow
        if (score >= 60) return "#fd7e14"; // Orange
        return "#dc3545"; // Red
    }

    // Function to display error
    function displayError(message) {
        resultsContent.innerHTML = `
            <div style="text-align: center; padding: 3.2rem;">
                <ion-icon name="alert-circle-outline" style="
                    font-size: 6rem; 
                    color: #dc3545; 
                    margin-bottom: 2rem;
                "></ion-icon>
                <h4 style="font-size: 2.4rem; color: #333; margin-bottom: 1.6rem;">
                    Error Occurred
                </h4>
                <p style="font-size: 1.8rem; color: #666;">
                    ${message}
                </p>
                <button onclick="location.reload()" style="
                    background: #e67e22; 
                    color: white; 
                    border: none; 
                    padding: 1.2rem 2.4rem; 
                    border-radius: 6px; 
                    font-size: 1.6rem; 
                    cursor: pointer; 
                    margin-top: 2rem;
                ">
                    Try Again
                </button>
            </div>
        `;
    }

    // Add form validation
    function validateForm(data) {
        const errors = [];
        
        // Check required fields
        const requiredFields = ['gname', 'glocation', 'gday', 'gmonth', 'gyear', 'ghour', 'gmin', 'gapm', 'ggender',
                              'bname', 'blocation', 'bday', 'bmonth', 'byear', 'bhour', 'bmin', 'bapm', 'bgender'];
        
        requiredFields.forEach(field => {
            if (!data[field]) {
                errors.push(`${field.replace(/^[gb]/, '').replace(/^[a-z]/, c => c.toUpperCase())} is required`);
            }
        });
        
        // Validate date ranges
        if (data.gday && (data.gday < 1 || data.gday > 31)) {
            errors.push("Girl's birth day must be between 1 and 31");
        }
        if (data.bday && (data.bday < 1 || data.bday > 31)) {
            errors.push("Boy's birth day must be between 1 and 31");
        }
        if (data.gyear && (data.gyear < 1900 || data.gyear > 2024)) {
            errors.push("Girl's birth year must be between 1900 and 2024");
        }
        if (data.byear && (data.byear < 1900 || data.byear > 2024)) {
            errors.push("Boy's birth year must be between 1900 and 2024");
        }
        
        return errors;
    }

    // Add real-time validation
    const inputs = form.querySelectorAll('input, select');
    inputs.forEach(input => {
        input.addEventListener('blur', function() {
            validateField(this);
        });
    });

    function validateField(field) {
        const value = field.value.trim();
        const fieldName = field.name;
        
        // Remove existing error styling
        field.classList.remove('error');
        const existingError = field.parentNode.querySelector('.error-message');
        if (existingError) {
            existingError.remove();
        }
        
        // Validate based on field type
        let isValid = true;
        let errorMessage = '';
        
        if (field.hasAttribute('required') && !value) {
            isValid = false;
            errorMessage = 'This field is required';
        } else if (field.type === 'number') {
            const numValue = parseInt(value);
            if (fieldName.includes('day') && (numValue < 1 || numValue > 31)) {
                isValid = false;
                errorMessage = 'Day must be between 1 and 31';
            } else if (fieldName.includes('year') && (numValue < 1900 || numValue > 2024)) {
                isValid = false;
                errorMessage = 'Year must be between 1900 and 2024';
            } else if (fieldName.includes('hour') && (numValue < 1 || numValue > 12)) {
                isValid = false;
                errorMessage = 'Hour must be between 1 and 12';
            } else if (fieldName.includes('min') && (numValue < 0 || numValue > 59)) {
                isValid = false;
                errorMessage = 'Minute must be between 0 and 59';
            }
        }
        
        if (!isValid) {
            field.classList.add('error');
            const errorDiv = document.createElement('div');
            errorDiv.className = 'error-message';
            errorDiv.style.cssText = 'color: #dc3545; font-size: 1.2rem; margin-top: 0.4rem;';
            errorDiv.textContent = errorMessage;
            field.parentNode.appendChild(errorDiv);
        }
    }
});

// Add CSS for error states
const style = document.createElement('style');
style.textContent = `
    .form-group input.error,
    .form-group select.error {
        border-color: #dc3545;
        box-shadow: 0 0 0 3px rgba(220, 53, 69, 0.1);
    }
    
    .error-message {
        color: #dc3545;
        font-size: 1.2rem;
        margin-top: 0.4rem;
    }
`;
document.head.appendChild(style);