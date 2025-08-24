// --- Page Navigation ---
document.addEventListener('DOMContentLoaded', () => {

    const pages = document.querySelectorAll('.page');
    const navLinks = document.querySelectorAll('.nav-link');
    const mobileMenuButton = document.getElementById('mobile-menu-button');
    const mobileMenu = document.getElementById('mobile-menu');

    // Function to handle navigation
    window.navigate = function(event, pageId) {
        if (event) event.preventDefault();
        
        // Hide all pages
        pages.forEach(page => page.classList.add('hidden'));
        
        // Show the target page
        const targetPage = document.getElementById(pageId);
        if (targetPage) {
            targetPage.classList.remove('hidden');
        }

        // Update active nav link
        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === `#${pageId}`) {
                link.classList.add('active');
            }
        });
        
        // Close mobile menu if open
        mobileMenu.classList.add('hidden');
    }
    
    // Mobile menu toggle
    mobileMenuButton.addEventListener('click', () => {
        mobileMenu.classList.toggle('hidden');
    });

    // --- Shape Calculation and Visualization ---
    const bustSlider = document.getElementById('bust');
    const waistSlider = document.getElementById('waist');
    const hipSlider = document.getElementById('hip');
    const shapeImage = document.getElementById('shapeImage');

    // SVG templates for different body shapes
    const createSvg = (pathData) => {
        const svg = `<svg viewBox="0 0 100 200" xmlns="http://www.w3.org/2000/svg" fill="none" stroke="#4A5568" stroke-width="2"><path d="${pathData}" /></svg>`;
        return `data:image/svg+xml;base64,${btoa(svg)}`;
    };

    const shapeImages = {
        "Apple (Round)": createSvg("M50 20 Q10 90, 50 160 Q90 90, 50 20 Z"),
        "Inverted Triangle": createSvg("M15 20 L85 20 L50 160 Z"),
        "Top Hourglass": createSvg("M15 20 Q50 85, 25 160 H75 Q50 85, 85 20 Z"),
        "Hourglass": createSvg("M20 20 Q50 85, 20 160 H80 Q50 85, 80 20 Z"),
        "Spoon": createSvg("M35 20 L65 20 L60 80 C 95 100, 95 140, 85 160 L15 160 C 5 140, 5 100, 40 80 Z"),
        "Triangle (Pear)": createSvg("M35 20 L65 20 L90 160 L10 160 Z"),
        "Rectangle (Athletic)": createSvg("M25 20 L75 20 L75 160 L25 160 Z"),
        "Balanced Shape": createSvg("M20 20 C 20 80, 80 80, 80 20 L80 160 C 80 80, 20 80, 20 160 Z")
    };
    
    function updateVisualization() {
        const bust = parseFloat(bustSlider.value);
        const waist = parseFloat(waistSlider.value);
        const hip = parseFloat(hipSlider.value);
        
        // Update slider value displays
        document.getElementById('bust-value').textContent = bust;
        document.getElementById('waist-value').textContent = waist;
        document.getElementById('hip-value').textContent = hip;

        // Get shape and update UI
        const shape = getBodyShape(bust, waist, hip);
        displayResult(shape.name, shape.description);
        updateImage(shape.name);
    }

    function updateImage(shapeName) {
        const newSrc = shapeImages[shapeName] || shapeImages["Balanced Shape"];
        if (shapeImage.src !== newSrc) {
            shapeImage.style.opacity = 0;
            setTimeout(() => {
                shapeImage.src = newSrc;
                shapeImage.style.opacity = 1;
            }, 300); // Match timeout with CSS transition
        }
    }

    [bustSlider, waistSlider, hipSlider].forEach(slider => {
        slider.addEventListener('input', updateVisualization);
    });

    function getBodyShape(bust, waist, hip) {
        // Apple
        if (waist / bust >= 0.9 && waist / hip >= 0.9 && waist > bust && waist > hip) {
            return { name: "Apple (Round)", description: "Your waist is wider than your bust and hips, creating a rounded silhouette." };
        }
        // Inverted Triangle
        if (bust > hip && (bust - hip) >= 3.6) {
            return { name: "Inverted Triangle", description: "Your bust is wider than your hips. This shape is characterized by broad shoulders and a full bust." };
        }
        // Spoon
        if (hip > bust && (hip - bust) > 2 && (hip - waist) >= 7) {
             return { name: "Spoon", description: "Your hips are larger than your bust with a defined waist, creating a distinct shelf-like appearance." };
        }
        // Triangle (Pear)
        if (hip > bust && (hip - bust) >= 3.6) {
            return { name: "Triangle (Pear)", description: "Your hips are wider than your bust. This shape is defined by a smaller top half and fuller hips and thighs." };
        }
        // Top Hourglass
        if (Math.abs(hip - bust) < 3.6 && bust > hip && waist / bust <= 0.75 && waist / hip <= 0.75) {
             return { name: "Top Hourglass", description: "You have a classic hourglass figure, but your bust is slightly larger than your hips." };
        }
        // Hourglass
        if (Math.abs(hip - bust) < 3.6 && waist / bust <= 0.75 && waist / hip <= 0.75) {
            return { name: "Hourglass", description: "Your bust and hip measurements are nearly equal, with a well-defined waist. This is a classic curvy shape." };
        }
        // Rectangle
        if (Math.abs(hip - bust) < 3.6 && Math.abs(bust - waist) < 9 && Math.abs(hip-waist) < 10) {
            return { name: "Rectangle (Athletic)", description: "Your bust, waist, and hip measurements are quite similar, creating a straight, athletic silhouette." };
        }
        
        return { name: "Balanced Shape", description: "Your proportions are balanced. You don't fall into one of the standard categories, showcasing a unique and beautiful shape." };
    }

    function displayResult(name, description) {
        document.getElementById('result').innerHTML = `
            <div class="text-left">
                <h3 class="text-2xl font-bold text-indigo-600 mb-2">${name}</h3>
                <p class="text-gray-600">${description}</p>
            </div>
        `;
    }
    
    // Initial setup
    navigate(null, 'home');
    updateVisualization();
});
