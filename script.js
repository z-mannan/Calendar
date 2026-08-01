const monthYearText = document.getElementById('monthYear');
const daysGrid = document.getElementById('daysGrid');
const prevBtn = document.getElementById('prevBtn');
const nextBtn = document.getElementById('nextBtn');
const todayBtn = document.getElementById('todayBtn');
const selectedDateText = document.getElementById('selectedDateText');

let currentDate = new Date();
let selectedElement = null;

const months = [
  "January", "February", "March", "April", "May", "June",
  "July", "August", "September", "October", "November", "December"
];

function renderCalendar() {
  const year = currentDate.getFullYear();
  const month = currentDate.getMonth();

  // Set Header Text
  monthYearText.textContent = `${months[month]} ${year}`;

  // Get First Day of Month & Total Days
  const firstDayIndex = new Date(year, month, 1).getDay();
  const totalDays = new Date(year, month + 1, 0).getDate();

  const realToday = new Date();

  daysGrid.innerHTML = '';

  // 1. Render empty slots for previous month padding
  for (let i = 0; i < firstDayIndex; i++) {
    const emptyDiv = document.createElement('div');
    emptyDiv.classList.add('day', 'empty');
    daysGrid.appendChild(emptyDiv);
  }

  // 2. Render actual month days
  for (let day = 1; day <= totalDays; day++) {
    const dayDiv = document.createElement('div');
    dayDiv.classList.add('day');
    dayDiv.textContent = day;

    // Check if it's today
    if (
      day === realToday.getDate() &&
      month === realToday.getMonth() &&
      year === realToday.getFullYear()
    ) {
      dayDiv.classList.add('today');
    }

    // Click event to select date
    dayDiv.addEventListener('click', () => {
      if (selectedElement) {
        selectedElement.classList.remove('selected');
      }
      dayDiv.classList.add('selected');
      selectedElement = dayDiv;

      selectedDateText.textContent = `${day} ${months[month]} ${year}`;
    });

    daysGrid.appendChild(dayDiv);
  }
}

// Navigation Event Listeners
prevBtn.addEventListener('click', () => {
  currentDate.setMonth(currentDate.getMonth() - 1);
  renderCalendar();
});

nextBtn.addEventListener('click', () => {
  currentDate.setMonth(currentDate.getMonth() + 1);
  renderCalendar();
});

todayBtn.addEventListener('click', () => {
  currentDate = new Date();
  renderCalendar();
});

// Initial Render
renderCalendar();