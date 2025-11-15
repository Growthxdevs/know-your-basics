import type { Challenge } from '../../types/challenge';

export const basicChallenges: Challenge[] = [
  {
    id: 'basic_01',
    title: 'Center the Div',
    description: 'Use JavaScript to center the red div inside the blue container',
    difficulty: 'basic',
    timeLimit: 180,
    initialHTML: `
      <div id="container" style="width: 80%; max-width: 300px; height: 60%; max-height: 300px; background: #0066cc; position: relative; margin: 0 auto;">
        <div id="target" style="width: 80px; height: 80px; background: #ff0000; position: absolute;"></div>
      </div>
    `,
    initialCSS: `/* Pre-loaded styles */`,
    starterCode: `function centerDiv() {
  // Your code here
  // Use document.getElementById() to get elements
  // Calculate center position: (containerWidth - targetWidth) / 2
}

// Call your function
centerDiv();`,
    solution: `function centerDiv() {
  const container = document.getElementById('container');
  const target = document.getElementById('target');
  const containerWidth = container.offsetWidth;
  const containerHeight = container.offsetHeight;
  const targetWidth = target.offsetWidth;
  const targetHeight = target.offsetHeight;
  target.style.left = (containerWidth - targetWidth) / 2 + 'px';
  target.style.top = (containerHeight - targetHeight) / 2 + 'px';
}
centerDiv();`,
    validationFn: (iframe) => {
      try {
        // Try to access document via contentWindow (works better with sandbox)
        const doc = iframe.contentDocument || iframe.contentWindow?.document;
        const win = iframe.contentWindow;
        
        if (!doc) {
          console.error('Validation: document is null (tried contentDocument and contentWindow.document)');
          return false;
        }
        
        if (!win) {
          console.error('Validation: contentWindow is null');
          return false;
        }
        
        // Debug: Log all elements in the document
        const allElements = doc.querySelectorAll('*');
        console.log('Validation: Found elements in iframe:', allElements.length);
        console.log('Validation: Element IDs:', Array.from(allElements).map(el => el.id).filter(Boolean));
        
        const target = doc.getElementById('target');
        if (!target) {
          console.log('Validation: target not found. Available IDs:', 
            Array.from(doc.querySelectorAll('[id]')).map(el => el.id));
          return false;
        }
        
        const container = doc.getElementById('container');
        if (!container) {
          console.log('Validation: container not found');
          return false;
        }
        
        const containerWidth = container.offsetWidth;
        const containerHeight = container.offsetHeight;
        
        // Check if container has valid dimensions
        if (containerWidth === 0 || containerHeight === 0) {
          console.log('Validation: container has zero dimensions', { containerWidth, containerHeight });
          return false;
        }
        
        const computedStyle = win.getComputedStyle(target);
        if (!computedStyle) {
          console.log('Validation: could not get computed style');
          return false;
        }
        
        const left = parseFloat(computedStyle.left) || 0;
        const top = parseFloat(computedStyle.top) || 0;
        const targetWidth = target.offsetWidth || 80;
        const targetHeight = target.offsetHeight || 80;
        
        const expectedLeft = (containerWidth - targetWidth) / 2;
        const expectedTop = (containerHeight - targetHeight) / 2;
        
        const leftDiff = Math.abs(left - expectedLeft);
        const topDiff = Math.abs(top - expectedTop);
        
        console.log('Validation details:', {
          left,
          top,
          expectedLeft,
          expectedTop,
          leftDiff,
          topDiff,
          containerWidth,
          containerHeight,
          targetWidth,
          targetHeight
        });
        
        // Allow 10px tolerance for centering
        return leftDiff < 10 && topDiff < 10;
      } catch (error) {
        console.error('Validation error:', error);
        return false;
      }
    },
    hints: [
      'Think about the position property',
      'Calculate the center: (containerWidth - targetWidth) / 2'
    ]
  },
  {
    id: 'basic_02',
    title: 'Change Background Color',
    description: 'Change the background color of the button to cyan (#00ffff) when clicked',
    difficulty: 'basic',
    timeLimit: 120,
    initialHTML: `
      <button id="colorButton" style="padding: 20px 40px; font-size: 18px; cursor: pointer; background: #333; color: white; border: 2px solid #00ffff; border-radius: 8px;">
        Click Me!
      </button>
    `,
    initialCSS: ``,
    starterCode: `// Add click event listener to the button
// Change background color to #00ffff when clicked
`,
    solution: `const button = document.getElementById('colorButton');
button.addEventListener('click', function() {
  button.style.backgroundColor = '#00ffff';
});`,
    validationFn: (iframe) => {
      try {
        const button = iframe.contentDocument?.getElementById('colorButton');
        if (!button) return false;
        const style = iframe.contentWindow?.getComputedStyle(button);
        if (!style) return false;
        return style.backgroundColor === 'rgb(0, 255, 255)' || style.backgroundColor === '#00ffff';
      } catch {
        return false;
      }
    },
    hints: [
      'Use addEventListener with "click" event',
      'Access style.backgroundColor property'
    ]
  },
  {
    id: 'basic_03',
    title: 'Toggle Visibility',
    description: 'Toggle the visibility of the div when the button is clicked',
    difficulty: 'basic',
    timeLimit: 120,
    initialHTML: `
      <button id="toggleBtn" style="padding: 15px 30px; margin-bottom: 20px; cursor: pointer; background: #00ffff; color: #000; border: none; border-radius: 5px; font-weight: bold;">
        Toggle
      </button>
      <div id="toggleDiv" style="width: 150px; height: 150px; background: #00ffff; border: 2px solid #fff;"></div>
    `,
    initialCSS: ``,
    starterCode: `// Add click event listener to toggle button
// Toggle the display style between 'none' and 'block'
`,
    solution: `const button = document.getElementById('toggleBtn');
const div = document.getElementById('toggleDiv');
button.addEventListener('click', function() {
  if (div.style.display === 'none') {
    div.style.display = 'block';
  } else {
    div.style.display = 'none';
  }
});`,
    validationFn: (iframe) => {
      try {
        const button = iframe.contentDocument?.getElementById('toggleBtn');
        const div = iframe.contentDocument?.getElementById('toggleDiv');
        if (!button || !div) return false;
        
        // Simulate click
        button.click();
        const afterClick = iframe.contentWindow?.getComputedStyle(div).display === 'none';
        
        // Click again to toggle back
        button.click();
        const afterSecondClick = iframe.contentWindow?.getComputedStyle(div).display !== 'none';
        
        return afterClick && afterSecondClick;
      } catch {
        return false;
      }
    },
    hints: [
      'Use style.display property',
      'Check if display is "none" to toggle'
    ]
  },
  {
    id: 'basic_04',
    title: 'Simple Counter',
    description: 'Create a counter that increments when the button is clicked and displays the count',
    difficulty: 'basic',
    timeLimit: 150,
    initialHTML: `
      <div style="text-align: center; padding: 40px;">
        <div id="count" style="font-size: 48px; color: #00ffff; margin-bottom: 20px; font-weight: bold;">0</div>
        <button id="incrementBtn" style="padding: 15px 30px; cursor: pointer; background: #00ffff; color: #000; border: none; border-radius: 5px; font-size: 18px; font-weight: bold;">
          Increment
        </button>
      </div>
    `,
    initialCSS: ``,
    starterCode: `// Create a counter variable
// Add click event listener to increment button
// Update the count display
`,
    solution: `let count = 0;
const countDisplay = document.getElementById('count');
const button = document.getElementById('incrementBtn');

button.addEventListener('click', function() {
  count++;
  countDisplay.textContent = count;
});`,
    validationFn: (iframe) => {
      try {
        const button = iframe.contentDocument?.getElementById('incrementBtn');
        const countDisplay = iframe.contentDocument?.getElementById('count');
        if (!button || !countDisplay) return false;
        
        const initialCount = parseInt(countDisplay.textContent || '0');
        button.click();
        const afterClick = parseInt(countDisplay.textContent || '0');
        
        return afterClick === initialCount + 1;
      } catch {
        return false;
      }
    },
    hints: [
      'Use a variable to store the count',
      'Update textContent on button click'
    ]
  },
  {
    id: 'basic_05',
    title: 'Add CSS Class',
    description: 'Add the "highlight" class to the div when the button is clicked',
    difficulty: 'basic',
    timeLimit: 120,
    initialHTML: `
      <button id="addClassBtn" style="padding: 15px 30px; margin-bottom: 20px; cursor: pointer; background: #00ffff; color: #000; border: none; border-radius: 5px; font-weight: bold;">
        Add Class
      </button>
      <div id="targetDiv" style="width: 150px; height: 150px; background: #333; border: 2px solid #666;"></div>
    `,
    initialCSS: `
      .highlight {
        background: #00ffff !important;
        box-shadow: 0 0 20px #00ffff;
      }
    `,
    starterCode: `// Add click event listener to button
// Use classList.add() to add the "highlight" class
`,
    solution: `const button = document.getElementById('addClassBtn');
const div = document.getElementById('targetDiv');

button.addEventListener('click', function() {
  div.classList.add('highlight');
});`,
    validationFn: (iframe) => {
      try {
        const button = iframe.contentDocument?.getElementById('addClassBtn');
        const div = iframe.contentDocument?.getElementById('targetDiv');
        if (!button || !div) return false;
        
        button.click();
        return div.classList.contains('highlight');
      } catch {
        return false;
      }
    },
    hints: [
      'Use classList.add() method',
      'Pass the class name as a string'
    ]
  }
];

