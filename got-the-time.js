function printPrettyDate(date) {
    // Arrays for day and month names
    const days = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
    const months = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];

    // Get day, month, date, year, and time components
    const day = days[date.getDay()];
    const month = months[date.getMonth()];
    const dayOfMonth = date.getDate();
    const year = date.getFullYear();
    
    // Get hours, minutes, seconds and determine AM/PM
    let hours = date.getHours();
    const minutes = date.getMinutes().toString().padStart(2, '0');
    const seconds = date.getSeconds().toString().padStart(2, '0');
    
    let amPm = 'AM';
    if (hours >= 12) {
        amPm = 'PM';
        if (hours > 12) {
            hours -= 12; // Convert to 12-hour format
        }
    } else if (hours === 0) {
        hours = 12; // Midnight case
    }

    // Format time in 12-hour format with AM/PM
    const timeString = `${hours.toString().padStart(2, '0')}:${minutes}:${seconds} ${amPm}`;

    // Print the final human-readable date/time
    console.log(`Today is ${day}, ${month} ${dayOfMonth}, ${year}, and the time is ${timeString}.`);
}
