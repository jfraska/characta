/**
 * Create an object composed of the picked object properties
 * @param {Object} object
 * @param {string[]} keys
 * @returns {Object}
 */
export default function pick<T extends object, K extends keyof T>(object: T, keys: K[]): Partial<Pick<T, K>> 
{
    return keys.reduce((obj, key) => {
    if (Object.prototype.hasOwnProperty.call(object, key)) {
        obj[key] = object[key];
    }
    return obj;
    }, {} as Partial<Pick<T, K>>);
}  