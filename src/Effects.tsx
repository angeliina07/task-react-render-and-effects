import React, { useEffect, useState } from 'react';
import { subscribe, unsubscribe } from './resources/API';

export function Effects(props: { sourceId: string }) {
    const { sourceId } = props;
    const [lastMessage, setLastMessage] = useState<number>(-1);

    // Сбрасываем сообщение при смене источника
    useEffect(() => {
        setLastMessage(-1);
    }, [sourceId]);

    useEffect(() => {
        const handleMessage = (message: number) => {
            setLastMessage(message);
        };

        subscribe(sourceId, handleMessage);

        return () => {
            unsubscribe(sourceId, handleMessage);
        };
    }, [sourceId]);

    return (
        <div>
            {sourceId}: {lastMessage}
        </div>
    );
}
