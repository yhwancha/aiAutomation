import React from 'react';
interface CardProps {
    children: React.ReactNode;
    selected?: boolean;
    onClick?: () => void;
    className?: string;
}
export declare const Card: React.FC<CardProps>;
export {};
