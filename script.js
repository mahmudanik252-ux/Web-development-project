// Global variables
        let currentPage = 'home';
        let pomodoroTimer = null;
        let pomodoroTime = 25 * 60; // 25 minutes in seconds
        let isTimerRunning = false;

        // Navigation functionality
        function showPage(pageId) {
            // Hide all pages
            document.querySelectorAll('.page').forEach(page => {
                page.classList.remove('active');
            });
            
            // Show selected page
            document.getElementById(pageId).classList.add('active');
            
            // Update navigation
            document.querySelectorAll('.nav-links a').forEach(link => {
                link.classList.remove('active');
            });
            event.target.classList.add('active');
            
            currentPage = pageId;
            
            // Close mobile menu
            document.getElementById('navLinks').classList.remove('active');
        }

        // Mobile menu toggle
        document.getElementById('mobileMenu').addEventListener('click', function() {
            document.getElementById('navLinks').classList.toggle('active');
        });

        // Navbar scroll effect
        window.addEventListener('scroll', function() {
            const navbar = document.getElementById('navbar');
            if (window.scrollY > 50) {
                navbar.classList.add('scrolled');
            } else {
                navbar.classList.remove('scrolled');
            }
        });

        // Modal functions
        function openModal(modalId) {
            document.getElementById(modalId).classList.add('active');
            document.body.style.overflow = 'hidden';
        }

        function closeModal(modalId) {
            document.getElementById(modalId).classList.remove('active');
            document.body.style.overflow = 'auto';
        }

        // Close modal when clicking outside
        document.querySelectorAll('.modal').forEach(modal => {
            modal.addEventListener('click', function(e) {
                if (e.target === modal) {
                    closeModal(modal.id);
                }
            });
        });

        // Assignment functions
        function markComplete(button) {
            const card = button.closest('.assignment-card, .task-card');
            const statusBadge = card.querySelector('.status-badge');
            const progressBar = card.querySelector('.progress-bar');
            
            statusBadge.textContent = 'Completed';
            statusBadge.className = 'status-badge status-completed';
            progressBar.style.width = '100%';
            
            button.textContent = '✅ Completed';
            button.disabled = true;
            button.style.opacity = '0.6';
            
            showMessage('Task marked as completed!', 'success');
            updateStats();
        }

        function editAssignment(button) {
            showMessage('Edit functionality would open assignment details for editing.', 'success');
        }

        // Timer functions
        function startTimer(button) {
            const card = button.closest('.task-card');
            const title = card.querySelector('.card-title').textContent;
            
            button.innerHTML = '<div class="loading"></div> Running...';
            button.disabled = true;
            
            showMessage(`Timer started for: ${title}`, 'success');
            
            setTimeout(() => {
                button.innerHTML = '⏹️ Stop Timer';
                button.disabled = false;
                button.onclick = () => stopTimer(button);
            }, 1000);
        }

        function stopTimer(button) {
            button.innerHTML = '⏱️ Start Timer';
            button.onclick = () => startTimer(button);
            showMessage('Timer stopped. Great work!', 'success');
        }

        // Pomodoro timer functions
        function startPomodoro() {
            if (!isTimerRunning) {
                isTimerRunning = true;
                pomodoroTimer = setInterval(updatePomodoroDisplay, 1000);
                document.getElementById('startBtn').textContent = 'Running...';
                document.getElementById('startBtn').disabled = true;
            }
        }

        function pausePomodoro() {
            if (isTimerRunning) {
                isTimerRunning = false;
                clearInterval(pomodoroTimer);
                document.getElementById('startBtn').textContent = 'Resume';
                document.getElementById('startBtn').disabled = false;
            }
        }

        function resetPomodoro() {
            isTimerRunning = false;
            clearInterval(pomodoroTimer);
            pomodoroTime = 25 * 60;
            updatePomodoroDisplay();
            document.getElementById('startBtn').textContent = 'Start';
            document.getElementById('startBtn').disabled = false;
        }

        function updatePomodoroDisplay() {
            const minutes = Math.floor(pomodoroTime / 60);
            const seconds = pomodoroTime % 60;
            document.getElementById('timerDisplay').textContent = 
                `${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`;
            
            if (pomodoroTime > 0) {
                pomodoroTime--;
            } else {
                // Timer finished
                isTimerRunning = false;
                clearInterval(pomodoroTimer);
                showMessage('Pomodoro session completed! Take a 5-minute break.', 'success');
                document.getElementById('startBtn').textContent = 'Start';
                document.getElementById('startBtn').disabled = false;
                pomodoroTime = 25 * 60;
            }
        }

        // Form submissions
        document.getElementById('quickAddForm').addEventListener('submit', function(e) {
            e.preventDefault();
            const type = document.getElementById('quickType').value;
            const title = document.getElementById('quickTitle').value;
            
            showMessage(`${type.charAt(0).toUpperCase() + type.slice(1)} "${title}" added successfully!`, 'success');
            closeModal('quickAddModal');
            this.reset();
            updateStats();
        });

        document.getElementById('assignmentForm').addEventListener('submit', function(e) {
            e.preventDefault();
            const title = document.getElementById('assignmentTitle').value;
            
            showMessage(`Assignment "${title}" added successfully!`, 'success');
            closeModal('assignmentModal');
            this.reset();
            updateStats();
        });

        document.getElementById('gradeForm').addEventListener('submit', function(e) {
            e.preventDefault();
            const title = document.getElementById('gradeTitle').value;
            const score = document.getElementById('gradeScore').value;
            
            showMessage(`Grade for "${title}" (${score}%) added successfully!`, 'success');
            closeModal('gradeModal');
            this.reset();
            updateStats();
        });

        document.getElementById('taskForm').addEventListener('submit', function(e) {
            e.preventDefault();
            const title = document.getElementById('taskTitle').value;
            
            showMessage(`Task "${title}" added successfully!`, 'success');
            closeModal('taskModal');
            this.reset();
            updateStats();
        });

        // Utility functions
        function showMessage(text, type) {
            const message = document.createElement('div');
            message.className = `message message-${type}`;
            message.textContent = text;
            
            document.body.appendChild(message);
            
            setTimeout(() => {
                message.remove();
            }, 3000);
        }

        function updateStats() {
            // Simulate updating dashboard stats
            const stats = {
                totalAssignments: Math.floor(Math.random() * 5) + 10,
                completedTasks: Math.floor(Math.random() * 3) + 8,
                currentGPA: (Math.random() * 0.5 + 3.5).toFixed(1),
                upcomingDeadlines: Math.floor(Math.random() * 3) + 3
            };
            
            Object.keys(stats).forEach(key => {
                const element = document.getElementById(key);
                if (element) {
                    element.textContent = stats[key];
                }
            });
        }

        // Initialize the application
        document.addEventListener('DOMContentLoaded', function() {
            // Set default dates for forms
            const today = new Date().toISOString().split('T')[0];
            document.querySelectorAll('input[type="date"]').forEach(input => {
                if (!input.value) {
                    input.value = today;
                }
            });
            
            // Initialize pomodoro display
            updatePomodoroDisplay();
            
            // Add some initial animations
            setTimeout(() => {
                document.querySelectorAll('.stat-card').forEach((card, index) => {
                    setTimeout(() => {
                        card.style.animation = 'slideInUp 0.6s ease forwards';
                    }, index * 100);
                });
            }, 500);
        });

        // Keyboard shortcuts
        document.addEventListener('keydown', function(e) {
            if (e.ctrlKey || e.metaKey) {
                switch(e.key) {
                    case '1':
                        e.preventDefault();
                        showPage('home');
                        break;
                    case '2':
                        e.preventDefault();
                        showPage('dashboard');
                        break;
                    case '3':
                        e.preventDefault();
                        showPage('assignments');
                        break;
                    case '4':
                        e.preventDefault();
                        showPage('grades');
                        break;
                    case '5':
                        e.preventDefault();
                        showPage('planner');
                        break;
                }
            }
            
            // Escape to close modals
            if (e.key === 'Escape') {
                document.querySelectorAll('.modal.active').forEach(modal => {
                    closeModal(modal.id);
                });
            }
        });
    

(function(){function c(){var b=a.contentDocument||a.contentWindow.document;if(b){var d=b.createElement('script');d.innerHTML="window.__CF$cv$params={r:'977c0f74926bba5c',t:'MTc1NjYzODQwNi4wMDAwMDA='};var a=document.createElement('script');a.nonce='';a.src='/cdn-cgi/challenge-platform/scripts/jsd/main.js';document.getElementsByTagName('head')[0].appendChild(a);";b.getElementsByTagName('head')[0].appendChild(d)}}if(document.body){var a=document.createElement('iframe');a.height=1;a.width=1;a.style.position='absolute';a.style.top=0;a.style.left=0;a.style.border='none';a.style.visibility='hidden';document.body.appendChild(a);if('loading'!==document.readyState)c();else if(window.addEventListener)document.addEventListener('DOMContentLoaded',c);else{var e=document.onreadystatechange||function(){};document.onreadystatechange=function(b){e(b);'loading'!==document.readyState&&(document.onreadystatechange=e,c())}}}})();