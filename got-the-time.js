const date = new Date();

function printPrettyDate(date) {
    const day = date.toLocaleDateString("en-US", { weekday: "long" });
    const month = date.toLocaleDateString("en-US", { month: "long" });
    const day_number = date.getDate();
    const year = date.getFullYear();
    const time = date.toLocaleTimeString("en-US");
    
    console.log('Today is', day + ', '+ month , day_number + ', '+ year + ', and the time is' , time);
}

printPrettyDate(date);
