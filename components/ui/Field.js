// Labelled form controls. Server-safe (no hooks): callers pass a unique `id`.
// Error text is linked with aria-describedby and the control gets aria-invalid.

const CONTROL =
    "w-full rounded-[3px] border bg-white px-3 text-ink placeholder:text-ink-soft/80 transition-colors focus:outline-2 focus:outline-offset-1 focus:outline-maroon";

function describedBy(id, hint, error) {
    const ids = [];
    if (hint) ids.push(`${id}-hint`);
    if (error) ids.push(`${id}-error`);
    return ids.length ? ids.join(" ") : undefined;
}

function FieldShell({ id, label, hint, error, required, children }) {
    return (
        <div className="flex flex-col gap-1.5">
            <label htmlFor={id} className="text-sm font-semibold text-ink">
                {label}
                {required ? <span className="text-maroon"> *</span> : null}
            </label>
            {children}
            {hint && !error ? (
                <p id={`${id}-hint`} className="text-caption text-ink-soft">
                    {hint}
                </p>
            ) : null}
            {error ? (
                <p id={`${id}-error`} className="text-caption font-medium text-maroon">
                    {error}
                </p>
            ) : null}
        </div>
    );
}

export function TextField({ id, label, hint, error, required, prefix, className = "", ...inputProps }) {
    const border = error ? "border-maroon" : "border-line-strong";
    return (
        <FieldShell id={id} label={label} hint={hint} error={error} required={required}>
            <div className="flex">
                {prefix ? (
                    <span className="inline-flex items-center rounded-l-[3px] border border-r-0 border-line-strong bg-paper-deep px-3 text-sm text-ink-soft">
                        {prefix}
                    </span>
                ) : null}
                <input
                    id={id}
                    required={required}
                    aria-invalid={error ? "true" : undefined}
                    aria-describedby={describedBy(id, hint, error)}
                    className={`${CONTROL} h-11 ${border} ${prefix ? "rounded-l-none" : ""} ${className}`}
                    {...inputProps}
                />
            </div>
        </FieldShell>
    );
}

export function TextAreaField({ id, label, hint, error, required, rows = 3, className = "", ...rest }) {
    const border = error ? "border-maroon" : "border-line-strong";
    return (
        <FieldShell id={id} label={label} hint={hint} error={error} required={required}>
            <textarea
                id={id}
                rows={rows}
                required={required}
                aria-invalid={error ? "true" : undefined}
                aria-describedby={describedBy(id, hint, error)}
                className={`${CONTROL} py-2.5 ${border} ${className}`}
                {...rest}
            />
        </FieldShell>
    );
}

export function SelectField({ id, label, hint, error, required, options = [], className = "", ...rest }) {
    const border = error ? "border-maroon" : "border-line-strong";
    return (
        <FieldShell id={id} label={label} hint={hint} error={error} required={required}>
            <select
                id={id}
                required={required}
                aria-invalid={error ? "true" : undefined}
                aria-describedby={describedBy(id, hint, error)}
                className={`${CONTROL} h-11 ${border} ${className}`}
                {...rest}
            >
                {options.map((o) => (
                    <option key={o.value} value={o.value}>
                        {o.label}
                    </option>
                ))}
            </select>
        </FieldShell>
    );
}
