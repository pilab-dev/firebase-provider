import { useContext } from "react"
import { firebaseContext } from "./FirebaseProvider"

/**
 * Returns the Firebase context using useContext hook. Throws an error if the context is not available.
 * @return The Firebase context
 */
export const useFirebase = () => {
    const ctx = useContext(firebaseContext);

    if (!ctx) {
        throw new Error('useFirebase must be wrapped with FirebaseProvider')
    }

    return ctx
}

export default useFirebase