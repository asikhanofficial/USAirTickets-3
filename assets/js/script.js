/**
 * USAirTickets — Interactive Website Script
 * Handles mobile navigation, FAQ accordion, copyright year,
 * and the automatic 1-second call assistance popup.
 */
(function () {
  'use strict';

  function initMobileMenu() {
    var toggleBtn = document.getElementById('mobile-menu-toggle');
    var drawer = document.getElementById('mobile-nav-drawer');

    if (!toggleBtn || !drawer) {
      return;
    }

    function setMenuOpen(isOpen) {
      toggleBtn.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
      toggleBtn.setAttribute(
        'aria-label',
        isOpen ? 'Close navigation menu' : 'Open navigation menu'
      );
      drawer.hidden = !isOpen;
    }

    toggleBtn.addEventListener('click', function () {
      var expanded = toggleBtn.getAttribute('aria-expanded') === 'true';
      setMenuOpen(!expanded);
    });

    var drawerLinks = drawer.querySelectorAll('a');
    for (var i = 0; i < drawerLinks.length; i++) {
      drawerLinks[i].addEventListener('click', function () {
        setMenuOpen(false);
      });
    }

    document.addEventListener('keydown', function (event) {
      if (event.key === 'Escape' && !drawer.hidden) {
        setMenuOpen(false);
        toggleBtn.focus();
      }
    });

    window.addEventListener('resize', function () {
      if (window.innerWidth > 960 && !drawer.hidden) {
        setMenuOpen(false);
      }
    });
  }

  function initFaqAccordion() {
    var accordion = document.getElementById('faq-accordion');
    if (!accordion) {
      return;
    }

    var triggers = accordion.querySelectorAll('.faq-trigger');
    for (var i = 0; i < triggers.length; i++) {
      triggers[i].addEventListener('click', function () {
        var currentBtn = this;
        var isExpanded = currentBtn.getAttribute('aria-expanded') === 'true';
        var targetId = currentBtn.getAttribute('aria-controls');
        var targetPanel = targetId ? document.getElementById(targetId) : null;

        if (!targetPanel) {
          return;
        }

        // Collapse other open panels for a clean accordion flow
        for (var j = 0; j < triggers.length; j++) {
          var otherBtn = triggers[j];
          if (otherBtn !== currentBtn) {
            otherBtn.setAttribute('aria-expanded', 'false');
            var otherPanelId = otherBtn.getAttribute('aria-controls');
            var otherPanel = otherPanelId ? document.getElementById(otherPanelId) : null;
            if (otherPanel) {
              otherPanel.hidden = true;
            }
          }
        }

        currentBtn.setAttribute('aria-expanded', isExpanded ? 'false' : 'true');
        targetPanel.hidden = isExpanded;
      });
    }
  }

  function initCallPopup() {
    var backdrop = document.getElementById('call-popup-backdrop');
    var dialog = document.getElementById('call-popup-dialog');
    var closeBtn = document.getElementById('call-popup-close');

    if (!backdrop || !dialog || !closeBtn) {
      return;
    }

    var lastFocusedElement = null;

    function openPopup() {
      lastFocusedElement = document.activeElement;
      backdrop.hidden = false;
      document.body.classList.add('modal-open');
      closeBtn.focus();
    }

    function closePopup() {
      if (backdrop.hidden) {
        return;
      }
      backdrop.hidden = true;
      document.body.classList.remove('modal-open');
      if (lastFocusedElement && typeof lastFocusedElement.focus === 'function') {
        lastFocusedElement.focus();
      }
    }

    closeBtn.addEventListener('click', function () {
      closePopup();
    });

    // Close when clicking outside the popup card
    backdrop.addEventListener('click', function (event) {
      if (event.target === backdrop) {
        closePopup();
      }
    });

    // Close when pressing Escape
    document.addEventListener('keydown', function (event) {
      if (event.key === 'Escape' && !backdrop.hidden) {
        closePopup();
      }
    });

    // Automatically display after exactly 1 second on every fresh page visit
    window.setTimeout(openPopup, 1000);
  }

  function initCopyrightYear() {
    var yearEl = document.getElementById('copyright-year');
    if (yearEl) {
      yearEl.textContent = String(new Date().getFullYear());
    }
  }

  document.addEventListener('DOMContentLoaded', function () {
    initMobileMenu();
    initFaqAccordion();
    initCallPopup();
    initCopyrightYear();
  });
})();
