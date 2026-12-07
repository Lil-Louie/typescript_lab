export function identifyType(value) {
    if (value === null) return "null";
    if ( Array.isArray(value)) return "array";
    return typeof value;
}

export function isPrimitive(value) {
    if (value === null){
        return true;
    }
    const type = typeof value;

    return type !== "function" && type !== "object";

}

export function countTypes(values) {
    const counts = {};
    
    for (const value of values){
        const type = identifyType(value);
        counts[type] = (counts[type] ?? 0) + 1;
    }

    return counts;
}