import React from 'react';
import { fireEvent, render } from '@testing-library/react';
import Block from './Block';
import BoardContext from './BoardContext';
import DraggingContext from './DraggingContext';

function createInitialBoard(): string[][] {
    const board = Array.from({ length: 8 }, () => Array(8).fill(''));
    board[6][4] = 'white pawn';
    board[4][4] = '';
    return board;
}

function renderBlock(options: {
    x: number;
    y: number;
    from: string | null;
    board: string[][];
    canDrop: boolean;
    setPiecesInfo: jest.Mock;
    setIsWhiteTurn: jest.Mock;
}) {
    const { x, y, from, board, canDrop, setPiecesInfo, setIsWhiteTurn } = options;
    const { container } = render(
        <BoardContext.Provider
            value={{
                piecesInfo: board,
                setPiecesInfo,
                isWhiteTurn: true,
                setIsWhiteTurn,
            }}
        >
            <DraggingContext.Provider
                value={{
                    sourceBlockState: [from, jest.fn()],
                    canDropPiece: () => canDrop,
                }}
            >
                <Block x={x} y={y} blockId={`${y},${x}`} />
            </DraggingContext.Provider>
        </BoardContext.Provider>
    );
    return container.firstElementChild as HTMLElement;
}

test('handleDrop moves piece without mutating previous board rows', () => {
    const prev = createInitialBoard();
    const snapshot = prev.map(row => [...row]);
    let next: string[][] | undefined;

    const setPiecesInfo = jest.fn((updater) => {
        next = typeof updater === 'function' ? updater(prev) : updater;
    });
    const setIsWhiteTurn = jest.fn();

    const target = renderBlock({
        x: 4,
        y: 4,
        from: '6,4',
        board: prev,
        canDrop: true,
        setPiecesInfo,
        setIsWhiteTurn,
    });

    fireEvent.drop(target);

    expect(setPiecesInfo).toHaveBeenCalledTimes(1);
    expect(setIsWhiteTurn).toHaveBeenCalledTimes(1);
    expect(next).toBeDefined();
    expect(next).not.toBe(prev);
    expect(next![6]).not.toBe(prev[6]);
    expect(next![4]).not.toBe(prev[4]);
    expect(next![6][4]).toBe('');
    expect(next![4][4]).toBe('white pawn');
    expect(prev).toEqual(snapshot);
});

test('handleDrop ignores dropping on the same square', () => {
    const prev = createInitialBoard();
    const setPiecesInfo = jest.fn();
    const setIsWhiteTurn = jest.fn();

    const target = renderBlock({
        x: 4,
        y: 6,
        from: '6,4',
        board: prev,
        canDrop: true,
        setPiecesInfo,
        setIsWhiteTurn,
    });

    fireEvent.drop(target);

    expect(setPiecesInfo).not.toHaveBeenCalled();
    expect(setIsWhiteTurn).not.toHaveBeenCalled();
});

test('handleDrop ignores illegal drops', () => {
    const prev = createInitialBoard();
    const setPiecesInfo = jest.fn();
    const setIsWhiteTurn = jest.fn();

    const target = renderBlock({
        x: 3,
        y: 4,
        from: '6,4',
        board: prev,
        canDrop: false,
        setPiecesInfo,
        setIsWhiteTurn,
    });

    fireEvent.drop(target);

    expect(setPiecesInfo).not.toHaveBeenCalled();
    expect(setIsWhiteTurn).not.toHaveBeenCalled();
});
