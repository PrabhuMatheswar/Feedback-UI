document.addEventListener('DOMContentLoaded', () => {
    const emojiItems = document.querySelectorAll('.emoji-item');
    const feedbackMessage = document.querySelector('.feedback-message');
    const feedbackForm = document.getElementById('feedbackForm');
    let selectedEmoji = null;
    let selectedRating = null;

    emojiItems.forEach(item => {
        item.addEventListener('click', () => {
            // Remove selected class from previously selected emoji
            if (selectedEmoji) {
                selectedEmoji.classList.remove('selected');
            }

            // Add selected class to current emoji
            item.classList.add('selected');
            selectedEmoji = item;

            // Get the rating and show appropriate message
            const rating = parseInt(item.getAttribute('data-rating'));
            selectedRating = rating;
            showFeedbackMessage(rating);
        });
    });

    feedbackForm.addEventListener('submit', (e) => {
        e.preventDefault();
        if (!selectedRating) {
            alert('Please select an emoji rating before submitting.');
            return;
        }

        const formData = {
            rating: selectedRating,
            name: document.getElementById('name').value,
            email: document.getElementById('email').value,
            comment: document.getElementById('comment').value
        };

        // Here you would typically send the data to a server
        console.log('Feedback submitted:', formData);
        
        // Show success message
        feedbackMessage.textContent = 'Thank you for your feedback!';
        feedbackMessage.style.backgroundColor = '#4bb4ff';
        feedbackMessage.style.color = '#333';
        feedbackMessage.classList.add('show-message');

        // Reset form
        feedbackForm.reset();
        selectedEmoji.classList.remove('selected');
        selectedEmoji = null;
        selectedRating = null;
    });

    function showFeedbackMessage(rating) {
        const messages = {
            1: 'We\'re sorry to hear that. We\'ll work on improving!',
            2: 'Thank you for your feedback. We\'ll try to do better!',
            3: 'Thanks for letting us know. We\'ll keep working on it!',
            4: 'Glad you had a good experience!',
            5: 'Awesome! Thank you for your fantastic feedback!'
        };

        feedbackMessage.textContent = messages[rating];
        feedbackMessage.style.backgroundColor = getRatingColor(rating);
        feedbackMessage.style.color = rating <= 2 ? '#fff' : '#333';
        feedbackMessage.classList.add('show-message');
    }

    function getRatingColor(rating) {
        const colors = {
            1: '#ff4b4b',
            2: '#ffa64b',
            3: '#ffc23dff',
            4: '#4be4ffff',
            5: '#0cdf16ec'
        };
        return colors[rating];
    }
});