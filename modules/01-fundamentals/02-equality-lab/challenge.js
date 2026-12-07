export function compareValues(a, b) {
    return {
            loose: a==b,
            strict: a===b,
            sameValue: Object.is(a,b)
    };
}

export function classifyTruthiness(values) {
    const truthy = [];
    const falsy = [];

    for(const value of values){
        if (value){
            truthy.push(value);
        } else {
            falsy.push(value);
        }
    }

    return { truthy, falsy };
}

export function safeNumber(value) {
    if (typeof value !== "number" && typeof value !== "string") {
        return null;
    }

    if (typeof value === "string" && value.trim() === "") {
        return null;
    }

    const number = Number(value);
    if (!Number.isFinite(number)){
        return null;
    }
    return number;
}

export function containsStrict(values, target) {
    for (const value of values){
        if (value === target){
            return true;
        }
    } 
    return false;
}

export function containsSameValueZero(values, target) {
    for (const value of values){
        if(Number.isNaN(value) && Number.isNaN(target)){
            return true;
        }

        if (value === target){
            return true;
        }
    } return false;
}