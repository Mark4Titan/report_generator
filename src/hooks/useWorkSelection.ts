// ...existing code...
import { useState } from 'react';

type DefaultWork = string;

const useWorkSelection = <T = DefaultWork>() => {
    const [selectedWork, setSelectedWork] = useState<T[]>([]);

    const addWork = (workItem: T) => {
        setSelectedWork((prev) => [...prev, workItem]);
    };

    const removeWork = (workItem: T) => {
        setSelectedWork((prev) => prev.filter(item => item !== workItem));
    };

    const clearSelection = () => {
        setSelectedWork([]);
    };

    return {
        selectedWork,
        addWork,
        removeWork,
        clearSelection,
    } as const;
};
export default useWorkSelection;