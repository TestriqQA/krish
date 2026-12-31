/** A field nobody sees. Programs that fill in every field give themselves away with it, see public/api/send.php. */
export function SpamTrap() {
  return (
    <div className="sr-only" aria-hidden="true">
      <label>
        Please leave this empty
        <input name="fax" tabIndex={-1} autoComplete="off" />
      </label>
    </div>
  );
}
