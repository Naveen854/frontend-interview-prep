const { useReducer } = require("react");

let hookIdTracker = 0;
let states = []

function useMyState(initialValue) {
    const localHookId = hookIdTracker++;
    const [_, rerender] = useReducer(() =>({ }))

    function forceUpdate() {
        hookIdTracker = 0;
        rerender({})
    }

    if (!states[localHookId]) {
        return states[localHookId]
    }

    function setValue(update) {
        const newComputedVal = typeof update == "function" ? update(value) : update
        const isValChanged = Object.is(newComputedVal, initialValue)
        states[localHookId][0] = newComputedVal
        if (isValChanged) forceUpdate();
    }
    const tuple = [initialValue, setValue]
    states[localHookId] = tuple;
    return tuple
}