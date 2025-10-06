// ServiceAI Platform JavaScript
// Main functionality for AI-powered service platform

// Global variables
let currentStep = 1;
const totalSteps = 4;
let formData = {};
let chatOpen = false;

// Initialize the application
document.addEventListener('DOMContentLoaded', function() {
    initializeAnimations();
    initializeForm();
    initializeServiceCards();
    initializeStatistics();
    initializeTypedText();
    initializeScrollAnimations();
});

// Initialize animations
function initializeAnimations() {
    // Animate floating shapes
    anime({
        targets: '.shape',
        translateY: [-20, 20],
        rotate: [0, 360],
        duration: 6000,
        loop: true,
        direction: 'alternate',
        easing: 'easeInOutSine',
        delay: anime.stagger(1000)
    });

    // Animate service cards on scroll
    const serviceCards = document.querySelectorAll('.service-card');
    serviceCards.forEach((card, index) => {
        anime({
            targets: card,
            translateY: [50, 0],
            opacity: [0, 1],
            duration: 800,
            delay: index * 200,
            easing: 'easeOutExpo'
        });
    });
}

// Initialize typewriter effect
function initializeTypedText() {
    if (document.getElementById('typed-text')) {
        new Typed('#typed-text', {
            strings: ['Powered by AI', 'Made Simple', 'For Everyone'],
            typeSpeed: 100,
            backSpeed: 50,
            backDelay: 2000,
            loop: true,
            showCursor: true,
            cursorChar: '|'
        });
    }
}

// Initialize form functionality
function initializeForm() {
    const form = document.getElementById('service-form');
    if (form) {
        form.addEventListener('submit', handleFormSubmit);
    }

    // Initialize service option selection
    const serviceOptions = document.querySelectorAll('.service-option');
    serviceOptions.forEach(option => {
        option.addEventListener('click', function() {
            serviceOptions.forEach(opt => opt.querySelector('div').classList.remove('border-blue-500', 'bg-blue-50'));
            this.querySelector('div').classList.add('border-blue-500', 'bg-blue-50');
            this.querySelector('input').checked = true;
        });
    });

    // Initialize urgency option selection
    const urgencyOptions = document.querySelectorAll('.urgency-option');
    urgencyOptions.forEach(option => {
        option.addEventListener('click', function() {
            urgencyOptions.forEach(opt => opt.querySelector('div').classList.remove('border-red-500', 'border-yellow-500', 'border-green-500'));
            const urgencyValue = this.querySelector('input').value;
            let borderClass = 'border-green-500';
            if (urgencyValue === 'emergency') borderClass = 'border-red-500';
            else if (urgencyValue === 'standard') borderClass = 'border-yellow-500';
            this.querySelector('div').classList.add(borderClass);
            this.querySelector('input').checked = true;
        });
    });
}

// Form navigation functions
function nextStep() {
    if (validateCurrentStep()) {
        if (currentStep < totalSteps) {
            currentStep++;
            updateFormStep();
        }
    }
}

function previousStep() {
    if (currentStep > 1) {
        currentStep--;
        updateFormStep();
    }
}

function updateFormStep() {
    // Hide all steps
    document.querySelectorAll('.form-step').forEach(step => {
        step.classList.remove('active');
    });
    
    // Show current step
    document.getElementById(`step-${currentStep}`).classList.add('active');
    
    // Update progress
    const progress = (currentStep / totalSteps) * 100;
    document.getElementById('progress-fill').style.width = `${progress}%`;
    document.getElementById('current-step').textContent = currentStep;
    
    // Update step title
    const stepTitles = ['Service Type', 'Location', 'Problem Description', 'Contact Info'];
    document.getElementById('step-title').textContent = stepTitles[currentStep - 1];
    
    // Update navigation buttons
    const prevBtn = document.getElementById('prev-btn');
    const nextBtn = document.getElementById('next-btn');
    const submitBtn = document.getElementById('submit-btn');
    
    if (currentStep === 1) {
        prevBtn.style.display = 'none';
    } else {
        prevBtn.style.display = 'block';
    }
    
    if (currentStep === totalSteps) {
        nextBtn.style.display = 'none';
        submitBtn.style.display = 'block';
    } else {
        nextBtn.style.display = 'block';
        submitBtn.style.display = 'none';
    }
}

function validateCurrentStep() {
    switch (currentStep) {
        case 1:
            const serviceType = document.querySelector('input[name="service-type"]:checked');
            if (!serviceType) {
                showNotification('Please select a service type', 'error');
                return false;
            }
            formData.serviceType = serviceType.value;
            break;
        case 2:
            const address = document.getElementById('address').value;
            const city = document.getElementById('city').value;
            const zip = document.getElementById('zip').value;
            if (!address || !city || !zip) {
                showNotification('Please fill in all location fields', 'error');
                return false;
            }
            formData.location = { address, city, zip };
            break;
        case 3:
            const problem = document.getElementById('problem-description').value;
            const urgency = document.querySelector('input[name="urgency"]:checked');
            if (!problem || !urgency) {
                showNotification('Please describe your problem and select urgency', 'error');
                return false;
            }
            formData.problem = problem;
            formData.urgency = urgency.value;
            break;
        case 4:
            const firstName = document.getElementById('first-name').value;
            const lastName = document.getElementById('last-name').value;
            const phone = document.getElementById('phone').value;
            const email = document.getElementById('email').value;
            if (!firstName || !lastName || !phone || !email) {
                showNotification('Please fill in all contact fields', 'error');
                return false;
            }
            formData.contact = { firstName, lastName, phone, email };
            break;
    }
    return true;
}

function handleFormSubmit(e) {
    e.preventDefault();
    if (validateCurrentStep()) {
        // Simulate AI processing
        showAILoading();
        setTimeout(() => {
            hideAILoading();
            showAIRecommendations();
        }, 3000);
    }
}

function showAILoading() {
    const modal = document.createElement('div');
    modal.className = 'fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50';
    modal.innerHTML = `
        <div class="bg-white rounded-2xl p-8 max-w-md mx-4 text-center">
            <div class="ai-glow w-16 h-16 bg-blue-600 rounded-full flex items-center justify-center mx-auto mb-4">
                <svg class="w-8 h-8 text-white animate-spin" fill="none" viewBox="0 0 24 24">
                    <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle>
                    <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                </svg>
            </div>
            <h3 class="text-xl font-semibold text-gray-900 mb-2">AI is analyzing your request</h3>
            <p class="text-gray-600 mb-4">Finding the perfect service providers for your needs...</p>
            <div class="space-y-2">
                <div class="text-sm text-gray-500">Analyzing service requirements</div>
                <div class="text-sm text-gray-500">Checking provider availability</div>
                <div class="text-sm text-gray-500">Calculating optimal pricing</div>
            </div>
        </div>
    `;
    document.body.appendChild(modal);
}

function hideAILoading() {
    const modal = document.querySelector('.fixed.inset-0');
    if (modal) {
        modal.remove();
    }
}

function showAIRecommendations() {
    const modal = document.createElement('div');
    modal.className = 'fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4';
    modal.innerHTML = `
        <div class="bg-white rounded-2xl p-8 max-w-4xl w-full max-h-[90vh] overflow-y-auto">
            <div class="flex justify-between items-center mb-6">
                <h3 class="text-2xl font-bold text-gray-900">AI Recommendations</h3>
                <button onclick="this.closest('.fixed').remove()" class="text-gray-400 hover:text-gray-600">
                    <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"></path>
                    </svg>
                </button>
            </div>
            
            <div class="mb-6 p-4 bg-blue-50 rounded-lg">
                <h4 class="font-semibold text-blue-900 mb-2">AI Analysis Complete</h4>
                <p class="text-blue-700">Based on your request for ${formData.serviceType} services in ${formData.location.city}, we've found ${getProviderCount(formData.serviceType)} available providers.</p>
            </div>
            
            <div class="space-y-4">
                ${generateProviderCards()}
            </div>
            
            <div class="mt-8 flex justify-center space-x-4">
                <button onclick="window.location.href='providers.html'" class="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors">
                    View All Providers
                </button>
                <button onclick="this.closest('.fixed').remove()" class="px-6 py-3 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors">
                    Close
                </button>
            </div>
        </div>
    `;
    document.body.appendChild(modal);
}

function getProviderCount(serviceType) {
    const counts = {
        'electrical': 245,
        'plumbing': 189,
        'hvac': 156,
        'appliance': 98
    };
    return counts[serviceType] || 150;
}

function generateProviderCards() {
    const providers = [
        {
            name: 'Mike Johnson',
            service: 'Electrical Expert',
            rating: 4.9,
            reviews: 127,
            price: '$89',
            time: '15 min',
            image: 'resources/provider-1.jpg'
        },
        {
            name: 'Sarah Davis',
            service: 'Master Electrician',
            rating: 4.8,
            reviews: 89,
            price: '$95',
            time: '25 min',
            image: 'resources/provider-2.jpg'
        },
        {
            name: 'Tom Wilson',
            service: 'Electrical Technician',
            rating: 4.7,
            reviews: 156,
            price: '$78',
            time: '35 min',
            image: 'resources/provider-3.jpg'
        }
    ];
    
    return providers.map(provider => `
        <div class="border border-gray-200 rounded-lg p-4 hover:shadow-lg transition-shadow">
            <div class="flex items-center space-x-4">
                <img src="${provider.image}" alt="${provider.name}" class="w-16 h-16 rounded-lg object-cover">
                <div class="flex-1">
                    <div class="flex justify-between items-start">
                        <div>
                            <h4 class="font-semibold text-gray-900">${provider.name}</h4>
                            <p class="text-sm text-gray-600">${provider.service}</p>
                            <div class="flex items-center space-x-2 mt-1">
                                <div class="flex items-center">
                                    ${generateStars(provider.rating)}
                                    <span class="text-sm text-gray-600 ml-1">${provider.rating}</span>
                                </div>
                                <span class="text-sm text-gray-500">(${provider.reviews} reviews)</span>
                            </div>
                        </div>
                        <div class="text-right">
                            <div class="text-xl font-bold text-gray-900">${provider.price}</div>
                            <div class="text-sm text-gray-600">${provider.time} away</div>
                            <button class="mt-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors text-sm">
                                Book Now
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    `).join('');
}

function generateStars(rating) {
    const fullStars = Math.floor(rating);
    const hasHalfStar = rating % 1 !== 0;
    let stars = '';
    
    for (let i = 0; i < fullStars; i++) {
        stars += '<svg class="w-4 h-4 text-yellow-400 fill-current" viewBox="0 0 20 20"><path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"/></svg>';
    }
    
    if (hasHalfStar) {
        stars += '<svg class="w-4 h-4 text-yellow-400 fill-current" viewBox="0 0 20 20"><path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" opacity="0.5"/></svg>';
    }
    
    return stars;
}

// Service card interactions
function initializeServiceCards() {
    const serviceCards = document.querySelectorAll('.service-card');
    serviceCards.forEach(card => {
        card.addEventListener('click', function() {
            const serviceType = this.querySelector('h3').textContent.toLowerCase();
            scrollToRequest();
            // Pre-select the service type in the form
            setTimeout(() => {
                const serviceInput = document.querySelector(`input[value="${serviceType.split(' ')[0]}"]`);
                if (serviceInput) {
                    serviceInput.checked = true;
                    serviceInput.closest('.service-option').querySelector('div').classList.add('border-blue-500', 'bg-blue-50');
                }
            }, 500);
        });
    });
}

// Statistics counter animation
function initializeStatistics() {
    const counters = document.querySelectorAll('[data-count]');
    
    const observerOptions = {
        threshold: 0.5,
        rootMargin: '0px 0px -100px 0px'
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const counter = entry.target;
                const target = parseInt(counter.getAttribute('data-count'));
                animateCounter(counter, target);
                observer.unobserve(counter);
            }
        });
    }, observerOptions);
    
    counters.forEach(counter => observer.observe(counter));
}

function animateCounter(element, target) {
    anime({
        targets: { count: 0 },
        count: target,
        duration: 2000,
        easing: 'easeOutExpo',
        update: function(anim) {
            element.textContent = Math.floor(anim.animatables[0].target.count).toLocaleString();
        }
    });
}

// Scroll animations
function initializeScrollAnimations() {
    const elements = document.querySelectorAll('.service-card, .step-indicator');
    
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                anime({
                    targets: entry.target,
                    translateY: [30, 0],
                    opacity: [0, 1],
                    duration: 800,
                    easing: 'easeOutExpo'
                });
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);
    
    elements.forEach(element => observer.observe(element));
}

// Utility functions
function scrollToRequest() {
    document.getElementById('service-request').scrollIntoView({
        behavior: 'smooth',
        block: 'start'
    });
}

function getCurrentLocation() {
    if (navigator.geolocation) {
        navigator.geolocation.getCurrentPosition(
            (position) => {
                // Simulate reverse geocoding
                document.getElementById('city').value = 'San Francisco';
                document.getElementById('zip').value = '94102';
                showNotification('Location detected successfully!', 'success');
            },
            (error) => {
                showNotification('Unable to get your location. Please enter manually.', 'error');
            }
        );
    } else {
        showNotification('Geolocation is not supported by this browser.', 'error');
    }
}

function showNotification(message, type = 'info') {
    const notification = document.createElement('div');
    notification.className = `fixed top-20 right-4 z-50 p-4 rounded-lg shadow-lg max-w-sm ${
        type === 'success' ? 'bg-green-600 text-white' :
        type === 'error' ? 'bg-red-600 text-white' :
        'bg-blue-600 text-white'
    }`;
    notification.textContent = message;
    
    document.body.appendChild(notification);
    
    // Animate in
    anime({
        targets: notification,
        translateX: [300, 0],
        opacity: [0, 1],
        duration: 300,
        easing: 'easeOutExpo'
    });
    
    // Remove after 3 seconds
    setTimeout(() => {
        anime({
            targets: notification,
            translateX: [0, 300],
            opacity: [1, 0],
            duration: 300,
            easing: 'easeInExpo',
            complete: () => notification.remove()
        });
    }, 3000);
}

// Chat widget functionality
function toggleChat() {
    if (chatOpen) {
        closeChat();
    } else {
        openChat();
    }
}

function openChat() {
    const chatWidget = document.getElementById('chat-widget');
    chatWidget.innerHTML = `
        <div class="bg-white rounded-2xl shadow-2xl w-80 h-96 flex flex-col">
            <div class="bg-blue-600 text-white p-4 rounded-t-2xl flex justify-between items-center">
                <div class="flex items-center space-x-2">
                    <div class="w-3 h-3 bg-green-400 rounded-full animate-pulse"></div>
                    <span class="font-semibold">AI Assistant</span>
                </div>
                <button onclick="closeChat()" class="text-white hover:text-gray-200">
                    <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"></path>
                    </svg>
                </button>
            </div>
            <div class="flex-1 p-4 overflow-y-auto" id="chat-messages">
                <div class="mb-4">
                    <div class="bg-gray-100 rounded-lg p-3 inline-block max-w-xs">
                        <p class="text-sm">Hello! I'm your AI assistant. How can I help you today?</p>
                    </div>
                </div>
            </div>
            <div class="p-4 border-t">
                <div class="flex space-x-2 mb-2">
                    <button onclick="sendQuickMessage('Get a quote')" class="px-3 py-1 bg-blue-100 text-blue-700 rounded-full text-sm hover:bg-blue-200 transition-colors">Get a quote</button>
                    <button onclick="sendQuickMessage('Book a service')" class="px-3 py-1 bg-green-100 text-green-700 rounded-full text-sm hover:bg-green-200 transition-colors">Book a service</button>
                </div>
                <div class="flex space-x-2">
                    <input type="text" id="chat-input" placeholder="Type your message..." class="flex-1 px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500">
                    <button onclick="sendMessage()" class="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors">
                        <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8"></path>
                        </svg>
                    </button>
                </div>
            </div>
        </div>
    `;
    chatOpen = true;
}

function closeChat() {
    const chatWidget = document.getElementById('chat-widget');
    chatWidget.innerHTML = `
        <button onclick="toggleChat()" class="ai-glow bg-blue-600 text-white p-4 rounded-full shadow-lg hover:bg-blue-700 transition-colors">
            <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z"></path>
            </svg>
        </button>
    `;
    chatOpen = false;
}

function sendMessage() {
    const input = document.getElementById('chat-input');
    const message = input.value.trim();
    if (message) {
        addChatMessage(message, 'user');
        input.value = '';
        
        // Simulate AI response
        setTimeout(() => {
            const response = generateAIResponse(message);
            addChatMessage(response, 'ai');
        }, 1000);
    }
}

function sendQuickMessage(message) {
    addChatMessage(message, 'user');
    setTimeout(() => {
        const response = generateAIResponse(message);
        addChatMessage(response, 'ai');
    }, 1000);
}

function addChatMessage(message, sender) {
    const chatMessages = document.getElementById('chat-messages');
    const messageDiv = document.createElement('div');
    messageDiv.className = `mb-4 ${sender === 'user' ? 'text-right' : 'text-left'}`;
    
    const messageClass = sender === 'user' 
        ? 'bg-blue-600 text-white inline-block max-w-xs' 
        : 'bg-gray-100 inline-block max-w-xs';
    
    messageDiv.innerHTML = `
        <div class="${messageClass} rounded-lg p-3">
            <p class="text-sm">${message}</p>
        </div>
    `;
    
    chatMessages.appendChild(messageDiv);
    chatMessages.scrollTop = chatMessages.scrollHeight;
}

function generateAIResponse(message) {
    const responses = {
        'hello': 'Hi there! How can I help you with your service needs today?',
        'get a quote': 'I\'d be happy to provide a quote! What type of service do you need?',
        'book a service': 'Great! Let me help you book a service. What type of service are you looking for?',
        'electrical': 'We have 245 verified electricians available. Would you like me to help you find one in your area?',
        'plumbing': 'We have 189 professional plumbers available. What\'s your location?',
        'hvac': 'We have 156 HVAC technicians available. Do you need heating or cooling service?',
        'pricing': 'Our pricing varies by service type and location. Electrical services start from $89, plumbing from $79, and HVAC from $129.',
        'emergency': 'For emergency services, we can have a provider at your location within 2 hours. Emergency rates apply.',
        'thank you': 'You\'re welcome! Is there anything else I can help you with?'
    };
    
    const lowerMessage = message.toLowerCase();
    for (const [key, response] of Object.entries(responses)) {
        if (lowerMessage.includes(key)) {
            return response;
        }
    }
    
    return 'I understand you\'re looking for service assistance. Could you tell me more about what you need? I can help with electrical, plumbing, HVAC, and other home services.';
}

// Quick request form handler
document.addEventListener('DOMContentLoaded', function() {
    const quickRequestForm = document.getElementById('quick-request');
    if (quickRequestForm) {
        quickRequestForm.addEventListener('submit', function(e) {
            e.preventDefault();
            showNotification('AI recommendations coming soon! Please use the full form below.', 'info');
        });
    }
});

// Export functions for global access
window.scrollToRequest = scrollToRequest;
window.getCurrentLocation = getCurrentLocation;
window.nextStep = nextStep;
window.previousStep = previousStep;
window.toggleChat = toggleChat;
window.sendMessage = sendMessage;
window.sendQuickMessage = sendQuickMessage;