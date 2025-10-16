const subjectsData = {
    'basic-math': {
        title: 'Basic Mathematics',
        description: 'Numbers, algebra, geometry and fundamental concepts',
        icon: '📊',
        modules: Array(10).fill().map((_, i) => ({
            title: `Module ${i+1}`,
            path: `modules/basic-math/basic-math-module-${i+1}.html`
        }))
    },
    'basic-science': {
        title: 'Basic Science',
        description: 'Physics, chemistry, biology fundamentals',
        icon: '🔬',
        modules: Array(10).fill().map((_, i) => ({
            title: `Module ${i+1}`,
            path: `modules/basic-science/basic-science-module-${i+1}.html`
        }))
    },
    'c-programming': {
        title: 'C Programming',
        description: 'Learn the foundation of programming with C language',
        icon: '💻',
        modules: Array(10).fill().map((_, i) => ({
            title: `Module ${i+1}`,
            path: `modules/c-programming/c-programming-module-${i+1}.html`
        }))
    },
    // Add all other subjects in the same format
    'computer-basics': {
        title: 'Computer Basics',
        description: 'Hardware, software, operating systems, and fundamentals',
        icon: '🖥️',
        modules: Array(10).fill().map((_, i) => ({
            title: `Module ${i+1}`,
            path: `modules/computer-basics/computer-basics-module-${i+1}.html`
        }))
    },
    'data-structures': {
        title: 'Data Structures',
        description: 'Arrays, linked lists, trees, graphs, and algorithms',
        icon: '🏗️',
        modules: Array(10).fill().map((_, i) => ({
            title: `Module ${i+1}`,
            path: `modules/data-structures/data-structures-module-${i+1}.html`
        }))
    },
    'general-knowledge': {
        title: 'General Knowledge',
        description: 'World facts, history, geography, and current affairs',
        icon: '🌍',
        modules: Array(10).fill().map((_, i) => ({
            title: `Module ${i+1}`,
            path: `modules/general-knowledge/general-knowledge-module-${i+1}.html`
        }))
    },
    'java': {
        title: 'Java Programming',
        description: 'Object-oriented programming with Java',
        icon: '☕',
        modules: Array(10).fill().map((_, i) => ({
            title: `Module ${i+1}`,
            path: `modules/java-programming/java-programming-module-${i+1}.html`
        }))
    },
    'python': {
        title: 'Python Programming',
        description: 'Modern programming language for beginners and experts',
        icon: '🐍',
        modules: Array(10).fill().map((_, i) => ({
            title: `Module ${i+1}`,
            path: `modules/python-programming/python-programming-module-${i+1}.html`
        }))
    },
    'web-basics': {
        title: 'Web Development Basics',
        description: 'HTML, CSS, JavaScript, and web technologies',
        icon: '🌐',
        modules: Array(10).fill().map((_, i) => ({
            title: `Module ${i+1}`,
            path: `modules/web-development/web-development-module-${i+1}.html`
        }))
    }
};