

function classifyDate (paev){

    const present = Date.now();
    const past = Date.now() > paev;
    const ancient = new Date(Date.now()).setFullYear(new Date(Date.now()).getFullYear() - 1);
    const distant_future = new Date(Date.now()).setFullYear(new Date(Date.now()).getFullYear() + 1);

    if (past){
        if (ancient > paev){
            return 'ancient';
        }

        return 'past';
        
    }

    if (distant_future < paev){
        return 'distant future'
    }

    return 'future';
    
}
