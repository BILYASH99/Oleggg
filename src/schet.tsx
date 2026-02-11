import React from 'react';

interface Counter {
    value: number;
}
const Counter: React.FC<Counter> = ({ value }) => {
    return (
        <div className="fish">
            <button >
                Закинул удочку: {value} раз
            </button>
        </div>
    );
};

export default Counter;