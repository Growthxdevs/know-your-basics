import type { Challenge } from '../../types/challenge';

export const advancedChallenges: Challenge[] = [
  {
    id: 'advanced_01',
    title: 'Mini Carousel',
    description: 'Create a carousel that cycles through images when clicking next/prev buttons',
    difficulty: 'advanced',
    timeLimit: 300,
    initialHTML: `
      <div id="carousel" style="width: 80%; max-width: 250px; height: 60%; max-height: 200px; position: relative; margin: 0 auto; border: 2px solid #00ffff; overflow: hidden;">
        <div id="slides" style="display: flex; width: 750px; transition: transform 0.5s;">
          <div style="width: 250px; height: 200px; background: #ff0055; flex-shrink: 0; display: flex; align-items: center; justify-content: center; color: white; font-size: 18px;">Slide 1</div>
          <div style="width: 250px; height: 200px; background: #00ffff; flex-shrink: 0; display: flex; align-items: center; justify-content: center; color: black; font-size: 18px;">Slide 2</div>
          <div style="width: 250px; height: 200px; background: #ffaa00; flex-shrink: 0; display: flex; align-items: center; justify-content: center; color: white; font-size: 18px;">Slide 3</div>
        </div>
        <button id="prevBtn" style="position: absolute; left: 5px; top: 50%; transform: translateY(-50%); padding: 8px; background: rgba(0,255,255,0.8); border: none; cursor: pointer; font-size: 16px;">‹</button>
        <button id="nextBtn" style="position: absolute; right: 5px; top: 50%; transform: translateY(-50%); padding: 8px; background: rgba(0,255,255,0.8); border: none; cursor: pointer; font-size: 16px;">›</button>
      </div>
    `,
    initialCSS: ``,
    starterCode: `// Track current slide index
// Add event listeners to buttons
// Update transform translateX to show current slide
`,
    solution: `let currentSlide = 0;
const slides = document.getElementById('slides');
const prevBtn = document.getElementById('prevBtn');
const nextBtn = document.getElementById('nextBtn');
const totalSlides = 3;

function updateCarousel() {
  slides.style.transform = \`translateX(-\${currentSlide * 250}px)\`;
}

nextBtn.addEventListener('click', function() {
  currentSlide = (currentSlide + 1) % totalSlides;
  updateCarousel();
});

prevBtn.addEventListener('click', function() {
  currentSlide = (currentSlide - 1 + totalSlides) % totalSlides;
  updateCarousel();
});`,
    validationFn: (iframe) => {
      try {
        const slides = iframe.contentDocument?.getElementById('slides');
        const nextBtn = iframe.contentDocument?.getElementById('nextBtn');
        if (!slides || !nextBtn) return false;
        
        nextBtn.click();
        // Check if transform is set (simplified validation)
        const transform = iframe.contentWindow?.getComputedStyle(slides).transform;
        return transform !== 'none' && transform !== '';
      } catch {
        return false;
      }
    },
    hints: [
      'Use modulo operator to cycle slides',
      'Update transform: translateX(-index * width)'
    ]
  },
  {
    id: 'advanced_02',
    title: 'Debounce Function',
    description: 'Implement a debounced search that only triggers after user stops typing for 500ms',
    difficulty: 'advanced',
    timeLimit: 300,
    initialHTML: `
      <div style="padding: 10px;">
        <input type="text" id="searchInput" placeholder="Type to search..." style="padding: 8px; width: 100%; max-width: 250px; background: #333; color: white; border: 2px solid #00ffff; border-radius: 5px; font-size: 14px;">
        <div id="results" style="margin-top: 10px; color: #00ffff; min-height: 20px; font-size: 14px;">Results will appear here...</div>
      </div>
    `,
    initialCSS: ``,
    starterCode: `// Create a debounce function
// Apply debounce to input event
// Update results after debounce delay
`,
    solution: `function debounce(func, delay) {
  let timeoutId;
  return function(...args) {
    clearTimeout(timeoutId);
    timeoutId = setTimeout(() => func.apply(this, args), delay);
  };
}

const input = document.getElementById('searchInput');
const results = document.getElementById('results');

const handleSearch = debounce(function() {
  const query = input.value;
  results.textContent = \`Searching for: \${query}\`;
}, 500);

input.addEventListener('input', handleSearch);`,
    validationFn: (iframe) => {
      try {
        const input = iframe.contentDocument?.getElementById('searchInput') as HTMLInputElement;
        const results = iframe.contentDocument?.getElementById('results');
        if (!input || !results) return false;
        
        // Type quickly
        input.value = 'test';
        input.dispatchEvent(new Event('input'));
        
        // Check that results haven't updated immediately
        const immediate = results.textContent === 'Results will appear here...';
        
        return immediate; // Simplified check
      } catch {
        return false;
      }
    },
    hints: [
      'Use setTimeout and clearTimeout',
      'Return a function that clears previous timeout'
    ]
  },
  {
    id: 'advanced_03',
    title: 'Nested Accordions',
    description: 'Create nested accordions that expand/collapse when clicked',
    difficulty: 'advanced',
    timeLimit: 350,
    initialHTML: `
      <div style="padding: 10px;">
        <div class="accordion-item" style="margin-bottom: 8px; border: 1px solid #00ffff;">
          <div class="accordion-header" style="padding: 10px; background: #222; cursor: pointer; color: #00ffff; font-weight: bold; font-size: 14px;">Section 1</div>
          <div class="accordion-content" style="display: none; padding: 10px; background: #333;">
            <div class="nested-item" style="margin-bottom: 5px; border: 1px solid #00cccc;">
              <div class="nested-header" style="padding: 8px; background: #2a2a2a; cursor: pointer; color: #00cccc; font-size: 13px;">Nested 1.1</div>
              <div class="nested-content" style="display: none; padding: 8px; background: #333; font-size: 13px;">Nested content 1.1</div>
            </div>
          </div>
        </div>
      </div>
    `,
    initialCSS: ``,
    starterCode: `// Add click handlers to accordion headers
// Toggle display of accordion content
// Handle nested accordions separately
`,
    solution: `const accordionHeaders = document.querySelectorAll('.accordion-header');
const nestedHeaders = document.querySelectorAll('.nested-header');

accordionHeaders.forEach(header => {
  header.addEventListener('click', function() {
    const content = this.nextElementSibling;
    const isOpen = content.style.display === 'block';
    content.style.display = isOpen ? 'none' : 'block';
  });
});

nestedHeaders.forEach(header => {
  header.addEventListener('click', function(e) {
    e.stopPropagation();
    const content = this.nextElementSibling;
    const isOpen = content.style.display === 'block';
    content.style.display = isOpen ? 'none' : 'block';
  });
});`,
    validationFn: (iframe) => {
      try {
        const header = iframe.contentDocument?.querySelector('.accordion-header');
        const content = iframe.contentDocument?.querySelector('.accordion-content');
        if (!header || !content) return false;
        
        header.click();
        const isOpen = iframe.contentWindow?.getComputedStyle(content).display === 'block';
        
        return isOpen;
      } catch {
        return false;
      }
    },
    hints: [
      'Use nextElementSibling to get content',
      'Use stopPropagation for nested items'
    ]
  },
  {
    id: 'advanced_04',
    title: 'Color Picker',
    description: 'Create a color picker that updates the background color in real-time',
    difficulty: 'advanced',
    timeLimit: 300,
    initialHTML: `
      <div style="padding: 10px;">
        <div id="colorDisplay" style="width: 100%; max-width: 200px; height: 120px; background: #000; border: 2px solid #00ffff; margin-bottom: 15px; border-radius: 5px;"></div>
        <label style="color: #00ffff; display: block; margin-bottom: 5px; font-size: 13px;">Red: <span id="redValue">0</span></label>
        <input type="range" id="redSlider" min="0" max="255" value="0" style="width: 100%; max-width: 200px; margin-bottom: 8px;">
        <label style="color: #00ffff; display: block; margin-bottom: 5px; font-size: 13px;">Green: <span id="greenValue">0</span></label>
        <input type="range" id="greenSlider" min="0" max="255" value="0" style="width: 100%; max-width: 200px; margin-bottom: 8px;">
        <label style="color: #00ffff; display: block; margin-bottom: 5px; font-size: 13px;">Blue: <span id="blueValue">0</span></label>
        <input type="range" id="blueSlider" min="0" max="255" value="0" style="width: 100%; max-width: 200px;">
      </div>
    `,
    initialCSS: ``,
    starterCode: `// Add input event listeners to all sliders
// Update color display and value spans
// Convert RGB values to hex or rgb() format
`,
    solution: `const redSlider = document.getElementById('redSlider');
const greenSlider = document.getElementById('greenSlider');
const blueSlider = document.getElementById('blueSlider');
const redValue = document.getElementById('redValue');
const greenValue = document.getElementById('greenValue');
const blueValue = document.getElementById('blueValue');
const colorDisplay = document.getElementById('colorDisplay');

function updateColor() {
  const r = redSlider.value;
  const g = greenSlider.value;
  const b = blueSlider.value;
  
  redValue.textContent = r;
  greenValue.textContent = g;
  blueValue.textContent = b;
  
  colorDisplay.style.backgroundColor = \`rgb(\${r}, \${g}, \${b})\`;
}

redSlider.addEventListener('input', updateColor);
greenSlider.addEventListener('input', updateColor);
blueSlider.addEventListener('input', updateColor);`,
    validationFn: (iframe) => {
      try {
        const redSlider = iframe.contentDocument?.getElementById('redSlider') as HTMLInputElement;
        const colorDisplay = iframe.contentDocument?.getElementById('colorDisplay');
        if (!redSlider || !colorDisplay) return false;
        
        redSlider.value = '255';
        redSlider.dispatchEvent(new Event('input'));
        
        const bgColor = iframe.contentWindow?.getComputedStyle(colorDisplay).backgroundColor;
        return bgColor && bgColor.includes('255');
      } catch {
        return false;
      }
    },
    hints: [
      'Use input event for real-time updates',
      'Format as rgb(r, g, b)'
    ]
  },
  {
    id: 'advanced_05',
    title: 'Virtual Scrolling',
    description: 'Implement a virtual scrolling list that only renders visible items',
    difficulty: 'advanced',
    timeLimit: 400,
    initialHTML: `
      <div id="container" style="width: 100%; max-width: 200px; height: 60%; max-height: 250px; border: 2px solid #00ffff; overflow-y: auto; margin: 10px auto;">
        <div id="list" style="position: relative;"></div>
      </div>
    `,
    initialCSS: `
      .list-item {
        height: 50px;
        padding: 10px;
        border-bottom: 1px solid #00ffff;
        display: flex;
        align-items: center;
        color: white;
      }
    `,
    starterCode: `// Generate 100 items
// Calculate visible range based on scroll position
// Only render visible items
`,
    solution: `const container = document.getElementById('container');
const list = document.getElementById('list');
const itemHeight = 50;
const totalItems = 100;
const visibleCount = Math.ceil(container.clientHeight / itemHeight);

function renderItems() {
  const scrollTop = container.scrollTop;
  const startIndex = Math.floor(scrollTop / itemHeight);
  const endIndex = Math.min(startIndex + visibleCount + 1, totalItems);
  
  list.innerHTML = '';
  list.style.height = totalItems * itemHeight + 'px';
  list.style.paddingTop = startIndex * itemHeight + 'px';
  
  for (let i = startIndex; i < endIndex; i++) {
    const item = document.createElement('div');
    item.className = 'list-item';
    item.textContent = \`Item \${i + 1}\`;
    list.appendChild(item);
  }
}

container.addEventListener('scroll', renderItems);
renderItems();`,
    validationFn: (iframe) => {
      try {
        const list = iframe.contentDocument?.getElementById('list');
        if (!list) return false;
        
        // Check if items are rendered
        return list.children.length > 0 && list.children.length <= 15;
      } catch {
        return false;
      }
    },
    hints: [
      'Calculate start index from scrollTop / itemHeight',
      'Only render items in visible range'
    ]
  }
];

