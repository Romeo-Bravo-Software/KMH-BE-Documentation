// Sidebar Navigation Toggle
document.addEventListener('DOMContentLoaded', function() {
    // Initialize - show first section
    const firstSection = document.querySelector('.content-section');
    if (firstSection) {
        firstSection.classList.add('active');
    }

    // Set first nav link as active
    const firstNavLink = document.querySelector('.nav-sublist a');
    if (firstNavLink) {
        firstNavLink.classList.add('active');
    }

    // Handle nav toggle clicks
    const navToggles = document.querySelectorAll('.nav-toggle');
    navToggles.forEach(toggle => {
        toggle.addEventListener('click', function() {
            const section = this.getAttribute('data-section');
            const sublist = document.querySelector(`.nav-sublist[data-sublist="${section}"]`);
            
            // Toggle active class on button
            this.classList.toggle('active');
            
            // Toggle expanded class on sublist
            if (sublist) {
                sublist.classList.toggle('expanded');
            }
        });
    });

    // Handle nav link clicks
    const navLinks = document.querySelectorAll('.nav-sublist a');
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            
            const targetId = this.getAttribute('data-target');
            
            // Remove active class from all links
            navLinks.forEach(l => l.classList.remove('active'));
            
            // Add active class to clicked link
            this.classList.add('active');
            
            // Hide all content sections
            const sections = document.querySelectorAll('.content-section');
            sections.forEach(section => {
                section.classList.remove('active');
            });
            
            // Show target section
            const targetSection = document.getElementById(targetId);
            if (targetSection) {
                targetSection.classList.add('active');
                
                // Scroll to top of content
                document.querySelector('.main-content').scrollTop = 0;
            }
        });
    });

    // Expand parent section when link is clicked
    navLinks.forEach(link => {
        link.addEventListener('click', function() {
            const parentNavItem = this.closest('.nav-item');
            const toggle = parentNavItem.querySelector('.nav-toggle');
            const sublist = parentNavItem.querySelector('.nav-sublist');
            
            if (toggle && sublist) {
                toggle.classList.add('active');
                sublist.classList.add('expanded');
            }
        });
    });

    // Smooth scroll for anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            const href = this.getAttribute('href');
            if (href !== '#') {
                e.preventDefault();
                const target = document.querySelector(href);
                if (target) {
                    target.scrollIntoView({
                        behavior: 'smooth',
                        block: 'start'
                    });
                }
            }
        });
    });

    // Auto-expand sections with active links on page load
    navLinks.forEach(link => {
        if (link.classList.contains('active')) {
            const parentNavItem = link.closest('.nav-item');
            const toggle = parentNavItem.querySelector('.nav-toggle');
            const sublist = parentNavItem.querySelector('.nav-sublist');
            
            if (toggle && sublist) {
                toggle.classList.add('active');
                sublist.classList.add('expanded');
            }
        }
    });
});
