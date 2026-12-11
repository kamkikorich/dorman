import { OTPInput, type SlotProps } from 'input-otp';
import { forwardRef } from 'react';
import type { CSSProperties, InputHTMLAttributes } from 'react';

export type SegmentedInputProps = {
  maxLength: number;
  columns?: number;
  cellWidth?: number;
  cellHeight?: number;
  cellWidths?: number[];
  rowHeights?: number[];
  columnOffset?: number;
  borderless?: boolean;
  className?: string;
  style?: CSSProperties;
  slotsBeforeGap?: number[];
  gapWidth?: number;
  gapWidths?: Record<number, number>;
} & Omit<InputHTMLAttributes<HTMLInputElement>, 'maxLength' | 'onChange' | 'style' | 'value' | 'children'> & {
    value?: string;
    onChange?: (value: string) => unknown;
  };

function Slot({ char, hasFakeCaret, isActive }: SlotProps) {
  return (
    <div className="segmented-cell" data-active={isActive || undefined} aria-hidden="true">
      {char}
      {hasFakeCaret ? <span className="segmented-caret" /> : null}
    </div>
  );
}

export const SegmentedInput = forwardRef<HTMLInputElement, SegmentedInputProps>(function SegmentedInput({
  maxLength,
  columns = maxLength,
  cellWidth = 18,
  cellHeight = 18,
  cellWidths,
  rowHeights,
  columnOffset = 0,
  borderless = false,
  className = '',
  style,
  slotsBeforeGap = [],
  gapWidth = 10,
  gapWidths,
  ...inputProps
}, ref) {
  const gapSet = new Set(slotsBeforeGap);
  const rowWidth = cellWidths
    ? Array.from({ length: columns }, (_, index) => cellWidths[columnOffset + index] ?? cellWidth).reduce(
        (total, width) => total + width,
        0,
      )
    : columns * cellWidth;
  const gapTotal = slotsBeforeGap.reduce((total, slotIndex) => total + (gapWidths?.[slotIndex] ?? gapWidth), 0);

  return (
    <div className={`segmented-input-positioner ${className}`} style={style}>
      <OTPInput
        maxLength={maxLength}
        containerClassName="segmented-input"
        {...inputProps}
        ref={ref}
        render={({ slots }) => (
          <div
            className={`segmented-grid${borderless ? ' segmented-grid--borderless' : ''}`}
            style={
              {
                '--segmented-columns': columns,
                '--segmented-cell-width': `${cellWidth}px`,
                '--segmented-cell-height': `${cellHeight}px`,
              '--segmented-width': `${rowWidth + gapTotal}px`,
              '--segmented-gap-total': `${gapTotal}px`,
              } as CSSProperties
            }
          >
            {slots.map((slot, index) => (
              <div
                className="segmented-cell-wrap"
                key={index}
                style={{
                  width: cellWidths?.[(index % columns) + columnOffset] ?? cellWidth,
                  height: rowHeights?.[Math.floor(index / columns)] ?? cellHeight,
                  marginRight: gapSet.has(index) ? (gapWidths?.[index] ?? gapWidth) : undefined,
                }}
              >
                <Slot {...slot} />
              </div>
            ))}
          </div>
        )}
      />
    </div>
  );
});
