export type WorkItem = {
    title: string;
    count?: number; // якщо не вказано — вважаємо 1
    description?: string;
    status?: string;
};

