let currentSubject = null;
let currentModule = null;

// Initialize the page
document.addEventListener('DOMContentLoaded', function() {
    // Set up subject card clicks
    document.querySelectorAll('.subject-card').forEach(card => {
        card.addEventListener('click', function() {
            const subjectId = this.getAttribute('data-subject');
            showSubjectModules(subjectId);
        });
    });

    // Check URL for direct module loading
    const urlParams = new URLSearchParams(window.location.search);
    const subjectParam = urlParams.get('subject');
    const moduleParam = urlParams.get('module');
    
    if (subjectParam && subjectsData[subjectParam]) {
        if (moduleParam) {
            loadModule(subjectParam, moduleParam);
        } else {
            showSubjectModules(subjectParam);
        }
    }
});

// Show modules for a subject
function showSubjectModules(subjectId) {
    currentSubject = subjectId;
    const subject = subjectsData[subjectId];
    
    // Update subject info
    document.getElementById('subject-title').textContent = subject.title;
    document.getElementById('subject-description').textContent = subject.description;

    // Populate modules list
    const modulesList = document.getElementById('modules-list');
    modulesList.innerHTML = subject.modules.map(module => `
        <div class="module-item" data-module="${module.id}">
            <div class="module-icon">${subject.icon}</div>
            <div class="module-info">
                <h3>${module.title}</h3>
                <p>${subject.title}</p>
            </div>
        </div>
    `).join('');

    // Add click handlers to modules
    document.querySelectorAll('.module-item').forEach(item => {
        item.addEventListener('click', function() {
            const moduleId = this.getAttribute('data-module');
            loadModule(subjectId, moduleId);
        });
    });

    // Update UI
    document.getElementById('subjects-section').classList.add('hidden');
    document.getElementById('subject-content').classList.remove('hidden');
    document.getElementById('module-content').classList.add('hidden');
    document.getElementById('module-preview').classList.remove('hidden');
    
    // Update URL
    history.pushState({subject: subjectId}, '', `?subject=${subjectId}`);
}

// Load a specific module
async function loadModule(subjectId, moduleId) {
    currentModule = moduleId;
    const module = subjectsData[subjectId].modules.find(m => m.id === moduleId);
    
    // Show loading state
    document.getElementById('module-content').innerHTML = `
        <div class="loading">
            <div class="spinner"></div>
            <p>Loading module content...</p>
        </div>
    `;
    document.getElementById('module-content').classList.remove('hidden');
    document.getElementById('module-preview').classList.add('hidden');
    
    try {
        // Fetch the module HTML
        const response = await fetch(module.path);
        if (!response.ok) throw new Error('Failed to load');
        const html = await response.text();
        
        // Extract the main content
        const parser = new DOMParser();
        const doc = parser.parseFromString(html, 'text/html');
        const moduleContent = doc.querySelector('.module-main') || doc.body;
        
        // Insert into our page
        document.getElementById('module-content').innerHTML = moduleContent.innerHTML;
        
        // Update UI
        document.title = `${module.title} | ${subjectsData[subjectId].title}`;
        
        // Initialize module scripts
        initModuleScripts();
        
        // Update URL
        history.pushState(
            {subject: subjectId, module: moduleId}, 
            '', 
            `?subject=${subjectId}&module=${moduleId}`
        );
        
    } catch (error) {
        document.getElementById('module-content').innerHTML = `
            <div class="error">
                <p>⚠️ Failed to load module content</p>
                <button onclick="loadModule('${subjectId}', '${moduleId}')">Try Again</button>
            </div>
        `;
        console.error('Error loading module:', error);
    }
}

// Initialize module-specific functionality
function initModuleScripts() {
    // Mark section complete buttons
    document.querySelectorAll('.section-complete-btn').forEach(btn => {
        btn.addEventListener('click', function() {
            this.textContent = '✓ Completed';
            this.classList.add('completed');
            updateProgress();
        });
    });
    
    // Quiz/show solution buttons
    document.querySelectorAll('.show-solution-btn').forEach(btn => {
        btn.addEventListener('click', function() {
            const solution = this.previousElementSibling;
            solution.style.display = solution.style.display === 'none' ? 'block' : 'none';
            this.textContent = solution.style.display === 'none' ? 'Show Solution' : 'Hide Solution';
        });
    });
    
    // Back to topics button
    const backBtn = document.querySelector('.topic-header .back-btn');
    if (backBtn) {
        backBtn.addEventListener('click', showTopics);
    }
}

function showTopics() {
    document.getElementById('module-content').classList.add('hidden');
    document.getElementById('module-preview').classList.remove('hidden');
}

function goBackToSubjects() {
    document.getElementById('subjects-section').classList.remove('hidden');
    document.getElementById('subject-content').classList.add('hidden');
    history.pushState({}, '', window.location.pathname);
}

// Handle browser back/forward
window.addEventListener('popstate', function(event) {
    if (event.state && event.state.subject) {
        if (event.state.module) {
            loadModule(event.state.subject, event.state.module);
        } else {
            showSubjectModules(event.state.subject);
        }
    } else {
        goBackToSubjects();
    }
});