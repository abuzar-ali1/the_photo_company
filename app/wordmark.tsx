// Hand-lettered surname for the homepage. The full name remains selectable by screen readers.
export function PhotographerName() {
  return (
    <h1 className="photographer">
      Abdul<span className="sr-only"> Muneem</span>
      <svg className="surname" viewBox="0 0 445 140" fill="none" stroke="currentColor"
        strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <g transform="rotate(-5 222 75)">
          <path pathLength="1" strokeWidth="2.7" d="M5 64C-3 49 65-2 82 1C93 4 20 103 26 112C30 121 121 0 128 9C135 18 78 106 85 108C93 111 190-4 197 7C203 18 109 125 148 106C159 101 179 81 190 70" />
          <path pathLength="1" strokeWidth="3.1" d="M191 68C181 78 164 102 177 99C187 96 213 67 215 67C191 101 197 111 234 72C248 57 222 94 223 98C224 101 257 67 266 70C273 73 245 98 263 98C275 98 309 68 298 68C285 68 261 105 289 98C304 94 335 67 323 68C310 70 288 108 319 97C329 94 343 80 353 70C360 64 335 99 341 98C346 97 368 71 374 73C380 75 359 96 364 95C369 94 397 66 401 72C404 76 379 100 396 98C409 96 426 85 440 78" />
          <path pathLength="1" strokeWidth="1.8" d="M68 54C71 49 81 30 83 24M100 80C111 61 128 27 128 18M154 70C142 87 129 112 141 109M167 125C233 107 383 107 414 113C383 114 334 117 312 122" />
        </g>
      </svg>
    </h1>
  );
}
