function getElementsByTag(html_string){
    return document.getElementsByTag(html_string);
}

function getElementsByClassName(class_string){
    return document.getElementById(class_string).className;
}

function getElementById(ID_string){
    if (document.getElementById(class_string).length === 0){
        return undefined;
    }
    return document.getElementById(class_string);
}

function getElementsByAttribute(name_string, value_string){
    if (value_string.length && !name_string.length === 0){
        return document.querySelectorAll(name_string);
    }
    return document.querySelectorAll(name_string, value_string);
}