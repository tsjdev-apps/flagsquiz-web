// Flags Quiz - Main JavaScript

// Modal functionality
document.addEventListener('DOMContentLoaded', () => {
    // Get modal elements
    const infoModal = document.getElementById('infoModal');
    const infoButton = document.getElementById('infoButton');
    const closeModalButton = document.getElementById('closeModalButton');
    const closeModalFooterButton = document.getElementById('closeModalFooterButton');
    const modalBackground = infoModal.querySelector('.modal-background');

    // Function to open modal
    const openModal = () => {
        infoModal.classList.add('is-active');
    };

    // Function to close modal
    const closeModal = () => {
        infoModal.classList.remove('is-active');
    };

    // Event listeners
    infoButton.addEventListener('click', openModal);
    closeModalButton.addEventListener('click', closeModal);
    closeModalFooterButton.addEventListener('click', closeModal);
    modalBackground.addEventListener('click', closeModal);

    // Close modal on ESC key
    document.addEventListener('keydown', (event) => {
        if (event.key === 'Escape' && infoModal.classList.contains('is-active')) {
            closeModal();
        }
    });
});
