document.addEventListener('DOMContentLoaded', function() {
    const todayBtn = document.getElementById('todayBtn');
    const prevBtn = document.getElementById('prevBtn');
    const nextBtn = document.getElementById('nextBtn');
    const actionMessage = document.getElementById('actionMessage');
    const editBtn = document.getElementById('editBtn');
    const deleteBtn = document.getElementById('deleteBtn');
    const saveBtn = document.getElementById('saveBtn');
    const notification = document.getElementById('notification');
    const scheduleBody = document.getElementById('scheduleBody');
    
    let selectedCell = null;
    let originalContent = '';
    
    // Color palette for dates (30 unique colors for each day of the month)
    const dateColors = [
        '#E3F2FD', '#F3E5F5', '#E8F5E8', '#FFF3E0', '#E0F2F1',
        '#FCE4EC', '#F1F8E9', '#FFF8E1', '#E0F7FA', '#F9FBE7',
        '#E8EAF6', '#E0F2F1', '#F1F8E9', '#FFFDE7', '#E1F5FE',
        '#F3E5F5', '#E8F5E8', '#FFF3E0', '#E0F2F1', '#FCE4EC',
        '#F1F8E9', '#FFF8E1', '#E0F7FA', '#F9FBE7', '#E8EAF6',
        '#E0F2F1', '#F1F8E9', '#FFFDE7', '#E1F5FE', '#F3E5F5'
    ];
    
    // Schedule data for November 2025
    const scheduleData = [
        { date: 1, day: 'SATURDAY', alarm: '6.00', train: '7.03', aSchedule: '8.30 - 2.30', backTrain: '15.38 / 16.01', school: '-', mcSchedule: '17.00 - 22.30', lSchedule: '-' },
        { date: 2, day: 'SUNDAY', alarm: '6.00', train: '7.03', aSchedule: '8.00 - 2.30', backTrain: '15.38 / 16.01', school: '-', mcSchedule: '17.00 - 22.30', lSchedule: '-' },
        { date: 3, day: 'MONDAY', alarm: '6.00', train: '7.03', aSchedule: '8.30 - 2.30', backTrain: '-', school: '13.00 - 17.00', mcSchedule: '18.00 - 23.00', lSchedule: '-' },
        { date: 4, day: 'TUESDAY', alarm: '6.00', train: '7.03', aSchedule: '8.15 - 11.00', backTrain: '12.04', school: '13.00 - 17.00', mcSchedule: '-', lSchedule: '18.00 - Late' },
        { date: 5, day: 'WEDNESDAY', alarm: '6.00', train: '7.03', aSchedule: '8.15 - 11.15', backTrain: '12.04', school: '13.00 - 17.00', mcSchedule: '-', lSchedule: '18.00 - Late' },
        { date: 6, day: 'THURSDAY', alarm: '-', train: '-', aSchedule: '-', backTrain: '-', school: '13.00 - 17.00', mcSchedule: '-', lSchedule: '18.00 - Late' },
        { date: 7, day: 'FRIDAY', alarm: '-', train: '-', aSchedule: '-', backTrain: '-', school: '13.00 - 17.00', mcSchedule: '18.00 - 23.00', lSchedule: '-' },
        { date: 8, day: 'SATURDAY', alarm: '6.00', train: '7.03', aSchedule: '9.00 - 14.30', backTrain: '15.38 / 16.01', school: '-', mcSchedule: '17.00 - 22.30', lSchedule: '-' },
        { date: 9, day: 'SUNDAY', alarm: '6.00', train: '7.03', aSchedule: '8.30 - 14.30', backTrain: '15.38 / 16.01', school: '-', mcSchedule: '17.00 - 22.30', lSchedule: '-' },
        { date: 10, day: 'MONDAY', alarm: '-', train: '-', aSchedule: '-', backTrain: '-', school: '13.00 - 17.00', mcSchedule: '18.00 - 23.00', lSchedule: '-' },
        { date: 11, day: 'TUESDAY', alarm: '6.00', train: '7.03', aSchedule: '8.15 - 11.30', backTrain: '12.04', school: '13.00 - 17.00', mcSchedule: '-', lSchedule: '18.00 - Late' },
        { date: 12, day: 'WEDNESDAY', alarm: '6.00', train: '7.03', aSchedule: '8.15 - 11.30', backTrain: '12.04', school: '13.00 - 17.00', mcSchedule: '-', lSchedule: '18.00 - Late' },
        { date: 13, day: 'THURSDAY', alarm: '6.00', train: '7.03', aSchedule: '8.15 - 11.30', backTrain: '12.04', school: '13.00 - 17.00', mcSchedule: '-', lSchedule: '18.00 - Late' },
        { date: 14, day: 'FRIDAY', alarm: '-', train: '-', aSchedule: '-', backTrain: '-', school: '13.00 - 17.00', mcSchedule: '18.00 - 23.00', lSchedule: '-' },
        { date: 15, day: 'SATURDAY', alarm: '6.00', train: '7.03', aSchedule: '9.00 - 14.30', backTrain: '15.38 / 16.01', school: '-', mcSchedule: '17.00 - 22.30', lSchedule: '-' },
        { date: 16, day: 'SUNDAY', alarm: '6.00', train: '7.03', aSchedule: '9.00 - 14.30', backTrain: '15.38 / 16.01', school: '-', mcSchedule: '17.00 - 22.30', lSchedule: '-' },
        { date: 17, day: 'MONDAY', alarm: '-', train: '-', aSchedule: '-', backTrain: '-', school: '13.00 - 17.00', mcSchedule: '18.00 - 23.00', lSchedule: '-' },
        { date: 18, day: 'TUESDAY', alarm: '6.00', train: '7.03', aSchedule: '8.15 - 11.30', backTrain: '12.04', school: '13.00 - 17.00', mcSchedule: '-', lSchedule: '18.00 - Late' },
        { date: 19, day: 'WEDNESDAY', alarm: '6.00', train: '7.03', aSchedule: '8.15 - 11.30', backTrain: '12.04', school: '13.00 - 17.00', mcSchedule: '-', lSchedule: '18.00 - Late' },
        { date: 20, day: 'THURSDAY', alarm: '6.00', train: '7.03', aSchedule: '8.15 - 11.30', backTrain: '12.04', school: '13.00 - 17.00', mcSchedule: '-', lSchedule: '18.00 - Late' },
        { date: 21, day: 'FRIDAY', alarm: '6.00', train: '7.03', aSchedule: '8.15 - 11.30', backTrain: '-', school: '13.00 - 17.00', mcSchedule: '18.00 - 23.00', lSchedule: '-' },
        { date: 22, day: 'SATURDAY', alarm: '6.00', train: '7.03', aSchedule: '8.30 - 14.30', backTrain: '15.38 / 16.01', school: '-', mcSchedule: '17.00 - 22.30', lSchedule: '-' },
        { date: 23, day: 'SUNDAY', alarm: '6.00', train: '7.03', aSchedule: '8.30 - 14.30', backTrain: '15.38 / 16.01', school: '-', mcSchedule: '17.00 - 22.30', lSchedule: '-' },
        { date: 24, day: 'MONDAY', alarm: '6.00', train: '7.03', aSchedule: '8.30 - 14.30', backTrain: '-', school: '13.00 - 17.00', mcSchedule: '18.00 - 23.00', lSchedule: '-' },
        { date: 25, day: 'TUESDAY', alarm: '-', train: '-', aSchedule: '-', backTrain: '-', school: '13.00 - 17.00', mcSchedule: '-', lSchedule: '18.00 - Late' },
        { date: 26, day: 'WEDNESDAY', alarm: '-', train: '-', aSchedule: '-', backTrain: '-', school: '13.00 - 17.00', mcSchedule: '-', lSchedule: '18.00 - Late' },
        { date: 27, day: 'THURSDAY', alarm: '-', train: '-', aSchedule: '-', backTrain: '-', school: '13.00 - 17.00', mcSchedule: '-', lSchedule: '18.00 - Late' },
        { date: 28, day: 'FRIDAY', alarm: '-', train: '-', aSchedule: '-', backTrain: '-', school: '13.00 - 17.00', mcSchedule: '18.00 - 23.00', lSchedule: '-' },
        { date: 29, day: 'SATURDAY', alarm: '6.00', train: '7.03', aSchedule: '8.30 - 14.30', backTrain: '15.38 / 16.01', school: '-', mcSchedule: '17.00 - 22.30', lSchedule: '-' },
        { date: 30, day: 'SUNDAY', alarm: '6.00', train: '7.03', aSchedule: '8.30 - 14.30', backTrain: '15.38 / 16.01', school: '-', mcSchedule: '17.00 - 22.30', lSchedule: '-' }
    ];

    // Generate table rows
    function generateTable() {
        scheduleBody.innerHTML = '';
        
        scheduleData.forEach((day, index) => {
            const row = document.createElement('tr');
            
            // Get unique color for this date
            const dateColor = dateColors[day.date - 1];
            
            // Apply date color to all cells in this row
            row.style.background = `linear-gradient(90deg, ${dateColor}, #ffffff)`;
            
            // Add weekend highlight for Saturdays and Sundays
            if (day.day === 'SATURDAY' || day.day === 'SUNDAY') {
                row.classList.add('weekend-highlight');
            }
            
            // Add today class for November 11
            if (day.date === 11) {
                row.classList.add('today');
            }
            
            row.innerHTML = `
                <td class="date-column">${day.date}</td>
                <td class="day-column">${day.day}</td>
                <td class="alarm-column ${getCellClass('alarm', day.alarm)}">${day.alarm}</td>
                <td class="train-column ${getCellClass('train', day.train)}">${day.train}</td>
                <td class="a-schedule-column ${getCellClass('aSchedule', day.aSchedule)}">${day.aSchedule}</td>
                <td class="back-train-column ${getCellClass('backTrain', day.backTrain)}">${day.backTrain}</td>
                <td class="school-column ${getCellClass('school', day.school)}">${day.school}</td>
                <td class="mc-schedule-column ${getCellClass('mcSchedule', day.mcSchedule)}">${day.mcSchedule}</td>
                <td class="l-schedule-column ${getCellClass('lSchedule', day.lSchedule)}">${day.lSchedule}</td>
            `;
            
            scheduleBody.appendChild(row);
        });
        
        // Add click events to all cells
        addCellClickEvents();
    }

    // Determine cell class based on content
    function getCellClass(type, content) {
        if (content === '-') return 'empty-cell';
        
        switch(type) {
            case 'alarm':
                return 'schedule-alarm';
            case 'train':
            case 'backTrain':
                return 'schedule-train';
            case 'aSchedule':
                return 'schedule-a';
            case 'mcSchedule':
                return 'schedule-mc';
            case 'lSchedule':
                return 'schedule-l';
            case 'school':
                return 'schedule-school';
            default:
                return 'empty-cell';
        }
    }

    // Add click events to table cells
    function addCellClickEvents() {
        const tableCells = document.querySelectorAll('td');
        tableCells.forEach(cell => {
            cell.addEventListener('click', function() {
                // Reset previously selected cell
                if (selectedCell) {
                    selectedCell.classList.remove('clicked');
                }
                
                // Set new selected cell
                selectedCell = this;
                selectedCell.classList.add('clicked');
                originalContent = this.textContent;
                
                // Update action message
                const date = this.closest('tr').querySelector('.date-column').textContent;
                const day = this.closest('tr').querySelector('.day-column').textContent;
                const columnHeader = this.closest('table').querySelector('th:nth-child(' + (Array.from(this.parentNode.children).indexOf(this) + 1) + ')').textContent;
                
                actionMessage.textContent = `Selected: ${date} ${day} - ${columnHeader}: ${this.textContent}`;
                
                // Show appropriate buttons based on cell content
                if (this.textContent === '-') {
                    editBtn.innerHTML = '<i class="fas fa-plus"></i> Add';
                    deleteBtn.style.display = 'none';
                } else {
                    editBtn.innerHTML = '<i class="fas fa-edit"></i> Edit';
                    deleteBtn.style.display = 'inline-block';
                }
            });
        });
    }

    // Edit button functionality
    editBtn.addEventListener('click', function() {
        if (!selectedCell) {
            showNotification('Please select a cell first');
            return;
        }
        
        if (editBtn.textContent.includes('Add')) {
            // For empty cells, prompt for new content
            const newContent = prompt('Enter new schedule:');
            if (newContent !== null) {
                selectedCell.textContent = newContent;
                showNotification('Schedule added successfully!');
                
                // Apply appropriate styling based on content
                applyCellStyling(selectedCell, newContent);
            }
        } else {
            // For existing content, allow editing
            const newContent = prompt('Edit schedule:', selectedCell.textContent);
            if (newContent !== null) {
                selectedCell.textContent = newContent;
                showNotification('Schedule updated successfully!');
                applyCellStyling(selectedCell, newContent);
            }
        }
    });

    // Delete button functionality
    deleteBtn.addEventListener('click', function() {
        if (!selectedCell) {
            showNotification('Please select a cell first');
            return;
        }
        
        if (confirm('Are you sure you want to delete this schedule?')) {
            selectedCell.textContent = '-';
            selectedCell.className = 'empty-cell';
            showNotification('Schedule deleted successfully!');
        }
    });

    // Save button functionality
    saveBtn.addEventListener('click', function() {
        showNotification('Changes saved successfully!');
        setTimeout(() => {
            actionMessage.textContent = 'Click on any schedule item to interact with it';
            if (selectedCell) {
                selectedCell.classList.remove('clicked');
                selectedCell = null;
            }
        }, 2000);
    });

    // Today button functionality
    todayBtn.addEventListener('click', function() {
        // Scroll to today's row
        const todayRow = document.querySelector('.today');
        if (todayRow) {
            todayRow.scrollIntoView({ behavior: 'smooth', block: 'center' });
            showNotification('Scrolled to today\'s schedule');
        }
    });

    // Navigation buttons
    prevBtn.addEventListener('click', function() {
        showNotification('Previous month feature coming soon!');
    });

    nextBtn.addEventListener('click', function() {
        showNotification('Next month feature coming soon!');
    });

    // Function to apply appropriate styling based on content
    function applyCellStyling(cell, content) {
        if (content.includes('Alarm') || content.includes('6.00')) {
            cell.className = 'schedule-alarm';
        } else if (content.includes('Train') || content.includes('7.03') || content.includes('12.04') || content.includes('4.01') || content.includes('15.38') || content.includes('16.01')) {
            cell.className = 'schedule-train';
        } else if (content.includes('A Schedule') || content.includes('8.30') || content.includes('9.00') || content.includes('8.15')) {
            cell.className = 'schedule-a';
        } else if (content.includes('MC Schedule') || content.includes('17.00') || content.includes('18.00')) {
            cell.className = 'schedule-mc';
        } else if (content.includes('L Schedule') || content.includes('Late')) {
            cell.className = 'schedule-l';
        } else if (content.includes('School') || content.includes('13.00') || content.includes('17.00')) {
            cell.className = 'schedule-school';
        } else if (content === '-') {
            cell.className = 'empty-cell';
        }
    }

    // Function to show notification
    function showNotification(message) {
        notification.textContent = message;
        notification.classList.add('show');
        
        setTimeout(() => {
            notification.classList.remove('show');
        }, 3000);
    }

    // Initialize the table
    generateTable();
});