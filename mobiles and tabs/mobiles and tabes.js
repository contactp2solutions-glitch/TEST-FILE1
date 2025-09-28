document.addEventListener('DOMContentLoaded', function() {
    // Get DOM elements
    const mobilesCard = document.getElementById('mobiles');
    const tabsCard = document.getElementById('tabs');
    const contentDisplay = document.getElementById('contentDisplay');
    
    // Sample data (replace with your actual data)
    const deviceData = {
        mobiles: [
            { name: "Samsung Galaxy S23", price: "₹799", specs: "6.1\" AMOLED, 8GB RAM" },
            { name: "iPhone 15", price: "₹899", specs: "6.1\" Super Retina, A16 Bionic" },
            { name: "OnePlus 11", price: "₹699 rs", specs: "6.7\" Fluid AMOLED, 16GB RAM" }
        ],
        tabs: [
            { name: "iPad Pro", price: "₹999", specs: "12.9\" Liquid Retina, M2 Chip" },
            { name: "Samsung Galaxy Tab S8", price: "$699", specs: "11\" LTPS TFT, 8GB RAM" },
            { name: "Microsoft Surface Pro 9", price: "$999", specs: "13\" PixelSense, 12th Gen Intel" }
        ]
    };

    // Function to display devices
    function displayDevices(deviceType) {
        // Set active card
        mobilesCard.classList.remove('active');
        tabsCard.classList.remove('active');
        document.getElementById(deviceType).classList.add('active');
        
        // Generate HTML for devices
        const devices = deviceData[deviceType];
        let html = `<h3>Available ${deviceType.charAt(0).toUpperCase() + deviceType.slice(1)}</h3>`;
        html += '<div class="device-list">';
        
        devices.forEach(device => {
            html += `
                <div class="device-card">
                    <h4>${device.name}</h4>
                    <p class="price">${device.price}</p>
                    <p class="specs">${device.specs}</p>
                </div>
            `;
        });
        
        html += '</div>';
        contentDisplay.innerHTML = html;
    }

    // Event listeners
    mobilesCard.addEventListener('click', () => displayDevices('mobiles'));
    tabsCard.addEventListener('click', () => displayDevices('tabs'));
    
    // Load mobiles by default
    displayDevices('mobiles');
});
