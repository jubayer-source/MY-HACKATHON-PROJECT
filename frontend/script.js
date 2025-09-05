document.getElementById('search-button').addEventListener('click', function() {
    const studentId = document.getElementById('search-input').value;

    if (studentId.trim() !== '') {
        // Redirect to a results page with the ID in the URL
        window.location.href = `results.html?id=${studentId}`;
    } else {
        alert('Please enter a valid ID to search.');
    }
});