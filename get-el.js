function getElementsByTag(html_string){
    return document.getElementsByTagName(html_string);
}

function getElementsByClassName(class_string){
    return document.getElementsByClassName(class_string);
}

function getElementById(ID_string){
    if (document.getElementById(ID_string) === null){
        return undefined;
    }
    return document.getElementById(class_string);
}

function getElementsByAttribute(name_string, value_string){
    if (value_string){
        return document.querySelectorAll(`[${name_string}="${value_string}"]`);
    }
    return document.querySelectorAll(`[${name_string}]`);
}