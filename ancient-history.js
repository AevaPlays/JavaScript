function classifyDate(date) {
    if (!(date instanceof Date) || isNaN(date)) {
        throw new Error("Invalid Date");
    }
    
    const now = new Date();
    const oneYearAgo = new Date();
    const oneYearFromNow = new Date();
    
    oneYearAgo.setFullYear(now.getFullYear() - 1);
    oneYearFromNow.setFullYear(now.getFullYear() + 1);
    
    if (date <= now) {
        return date <= oneYearAgo ? "ancient" : "past";
    } else {
        return date >= oneYearFromNow ? "distant future" : "future";
    }
}