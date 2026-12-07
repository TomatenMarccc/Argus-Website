/**
 * Hero illustration: woodland, open land, water and hills, with a faint
 * contour-line motif running through the terrain — the landscape being
 * measured, which is what the company does.
 *
 * Drawn entirely in code from fixed arrays: nothing to licence, no generated
 * imagery, and server and client markup always match. Detail is concentrated
 * in the lower half, because the headline sits over a light wash on top.
 */

type TreeProps = {
  x: number;
  scale: number;
  crown: string;
  trunk: string;
  kind?: "broadleaf" | "conifer";
};

function Tree({ x, scale, crown, trunk, kind = "broadleaf" }: TreeProps) {
  return (
    <g transform={`translate(${x} 0) scale(${scale})`}>
      <path d="M -5 0 C -5 -34 -7 -54 -4 -78 L 4 -78 C 7 -54 5 -34 5 0 Z" fill={trunk} />
      {kind === "broadleaf" ? (
        <g fill={crown}>
          <ellipse cx="0" cy="-118" rx="46" ry="41" />
          <ellipse cx="-34" cy="-94" rx="31" ry="27" />
          <ellipse cx="34" cy="-98" rx="29" ry="26" />
          <ellipse cx="-15" cy="-148" rx="29" ry="25" />
          <ellipse cx="19" cy="-144" rx="27" ry="23" />
          <ellipse cx="0" cy="-94" rx="38" ry="25" />
        </g>
      ) : (
        <g fill={crown}>
          <path d="M 0 -178 L 26 -118 L -26 -118 Z" />
          <path d="M 0 -146 L 34 -78 L -34 -78 Z" />
          <path d="M 0 -110 L 42 -34 L -42 -34 Z" />
        </g>
      )}
    </g>
  );
}

/** [x, scale, conifer] — placed by hand so the spacing never looks stamped. */
type Row = Array<[number, number, boolean]>;

const BACK: Row = [
  [20, 0.3, false], [78, 0.26, true], [132, 0.32, false], [196, 0.24, false],
  [252, 0.3, true], [310, 0.26, false], [372, 0.32, false], [430, 0.25, true],
  [1180, 0.28, true], [1238, 0.33, false], [1298, 0.25, false], [1356, 0.3, true],
  [1418, 0.27, false], [1478, 0.33, false], [1540, 0.26, true], [1596, 0.3, false],
];

const MID: Row = [
  [-20, 0.52, false], [56, 0.44, true], [138, 0.56, false], [224, 0.46, false],
  [304, 0.5, true], [386, 0.43, false], [452, 0.54, false],
  [1152, 0.46, true], [1232, 0.56, false], [1310, 0.44, false], [1388, 0.52, true],
  [1466, 0.47, false], [1548, 0.57, false], [1624, 0.5, true],
];

/** Scattered trees out on the open ground — meadow, not forest. */
const SOLITARY: Array<[number, number, number, boolean]> = [
  [612, 690, 0.3, false],
  [742, 668, 0.22, false],
  [968, 700, 0.34, true],
  [1086, 676, 0.26, false],
];

const NEAR: Array<[number, number, boolean]> = [
  [-56, 0.92, false], [96, 0.74, true], [1520, 0.8, true], [1668, 0.96, false],
];

export default function NatureScene({
  className = "",
  label,
}: {
  className?: string;
  label: string;
}) {
  return (
    <svg
      viewBox="0 0 1600 900"
      className={className}
      role="img"
      aria-label={label}
      preserveAspectRatio="xMidYMax slice"
    >
      <defs>
        <linearGradient id="ns-sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#F8FAF4" />
          <stop offset="55%" stopColor="#EEF5EA" />
          <stop offset="100%" stopColor="#E4F0E3" />
        </linearGradient>
        <radialGradient id="ns-sun" cx="0.74" cy="0.08" r="0.62">
          <stop offset="0%" stopColor="#FBF0CE" stopOpacity="0.85" />
          <stop offset="100%" stopColor="#FBF0CE" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="ns-meadow" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#D2E4BC" />
          <stop offset="100%" stopColor="#B9D79F" />
        </linearGradient>
        <linearGradient id="ns-water" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#D9E9ED" />
          <stop offset="100%" stopColor="#A9C8D7" />
        </linearGradient>
        <linearGradient id="ns-front" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#A2CB8C" />
          <stop offset="100%" stopColor="#86B873" />
        </linearGradient>
        <clipPath id="ns-hills">
          <path d="M0 468 C 190 406 340 440 486 400 C 648 356 790 404 936 380 C 1092 354 1232 398 1372 376 C 1472 360 1536 376 1600 364 V640 H0 Z" />
        </clipPath>
        <clipPath id="ns-ground">
          <path d="M0 560 C 250 532 430 552 650 538 C 880 524 1030 550 1250 536 C 1412 525 1510 540 1600 532 V900 H0 Z" />
        </clipPath>
      </defs>

      <rect width="1600" height="900" fill="url(#ns-sky)" />
      <rect width="1600" height="900" fill="url(#ns-sun)" />

      {/* Distant ridges, with contour lines reading as surveyed terrain */}
      <path d="M0 468 C 190 406 340 440 486 400 C 648 356 790 404 936 380 C 1092 354 1232 398 1372 376 C 1472 360 1536 376 1600 364 V640 H0 Z" fill="#D7E6D9" />
      <g clipPath="url(#ns-hills)" stroke="#AECCB4" strokeWidth="1.6" fill="none" opacity="0.8">
        <path d="M-40 500 C 170 444 330 474 486 436 C 650 396 792 440 940 418 C 1096 394 1236 434 1376 414 C 1480 398 1540 412 1640 402" />
        <path d="M-40 534 C 170 482 330 510 486 474 C 650 436 792 478 940 458 C 1096 436 1236 472 1376 454 C 1480 440 1540 452 1640 444" />
        <path d="M-40 568 C 170 520 330 546 486 512 C 650 476 792 516 940 498 C 1096 478 1236 510 1376 494 C 1480 482 1540 492 1640 486" />
      </g>

      <path d="M0 512 C 160 468 310 494 460 460 C 612 426 736 470 886 450 C 1036 430 1174 468 1324 446 C 1440 430 1528 446 1600 434 V660 H0 Z" fill="#C4DCC7" />

      {/* Far treeline sitting on the ridge */}
      <g transform="translate(0 540)">
        {BACK.map(([x, s, c], i) => (
          <Tree key={`b${i}`} x={x} scale={s} crown="#A6CBAC" trunk="#A8B6A2"
            kind={c ? "conifer" : "broadleaf"} />
        ))}
      </g>

      {/* Open ground */}
      <path d="M0 560 C 250 532 430 552 650 538 C 880 524 1030 550 1250 536 C 1412 525 1510 540 1600 532 V900 H0 Z" fill="url(#ns-meadow)" />

      {/* A survey line across the open ground — the measuring motif */}
      <g clipPath="url(#ns-ground)">
        <path d="M-20 648 C 240 626 470 652 700 636 C 940 620 1140 648 1380 630 C 1500 621 1560 630 1640 624"
          stroke="#8FB97C" strokeWidth="2" strokeDasharray="3 9" fill="none" opacity="0.75" />
        <g fill="#5E9A6C" opacity="0.8">
          <circle cx="300" cy="641" r="4.5" />
          <circle cx="700" cy="636" r="4.5" />
          <circle cx="1100" cy="641" r="4.5" />
          <circle cx="1460" cy="627" r="4.5" />
        </g>
      </g>

      {/* Stream: a narrow watercourse that meanders across the open ground */}
      <path
        d="M 818 546 C 812 586 786 614 752 642 C 714 674 696 708 706 748 C 716 788 700 836 662 872 C 640 892 628 898 620 900 L 690 900 C 706 886 724 862 740 834 C 764 792 772 752 760 714 C 750 682 762 658 790 636 C 826 608 846 578 850 546 Z"
        fill="url(#ns-water)"
      />
      <path d="M 836 562 C 830 598 806 624 774 650" stroke="#EDF5F8" strokeWidth="3.5" fill="none" opacity="0.8" strokeLinecap="round" />
      <path d="M 742 760 C 748 800 730 842 698 874" stroke="#EDF5F8" strokeWidth="2.5" fill="none" opacity="0.5" strokeLinecap="round" />

      {/* Gentle rises in the open ground, so the middle is not a flat plane */}
      <g clipPath="url(#ns-ground)" fill="#C6DEAE" opacity="0.7">
        <path d="M 240 700 C 350 650 470 656 560 702 C 460 726 330 728 240 700 Z" />
        <path d="M 1040 672 C 1150 626 1270 634 1356 678 C 1256 702 1130 700 1040 672 Z" />
      </g>

      {/* Forest stands flanking the open ground */}
      <g transform="translate(0 652)">
        {MID.map(([x, s, c], i) => (
          <Tree key={`m${i}`} x={x} scale={s} crown="#78B189" trunk="#879581"
            kind={c ? "conifer" : "broadleaf"} />
        ))}
      </g>

      {SOLITARY.map(([x, y, s, c], i) => (
        <g key={`s${i}`} transform={`translate(0 ${y})`}>
          <Tree x={x} scale={s} crown="#67A479" trunk="#7B8870"
            kind={c ? "conifer" : "broadleaf"} />
        </g>
      ))}

      {/* Foreground banks, layered for depth */}
      <path d="M0 756 C 200 728 360 756 492 804 C 340 858 160 868 0 858 Z" fill="#96C382" opacity="0.85" />
      <path d="M1600 736 C 1400 716 1210 756 1080 814 C 1250 866 1430 870 1600 854 Z" fill="#96C382" opacity="0.85" />
      <path d="M0 826 C 220 800 420 824 560 868 C 700 900 760 900 760 900 H0 Z" fill="url(#ns-front)" />
      <path d="M1600 812 C 1380 790 1160 820 1010 870 C 900 900 840 900 840 900 H1600 Z" fill="url(#ns-front)" />

      {/* Reeds at the water's edge */}
      <g stroke="#55905F" strokeWidth="3.5" strokeLinecap="round" fill="none" opacity="0.85">
        <path d="M602 886 C 602 856 596 836 584 818" />
        <path d="M618 892 C 618 862 626 840 640 824" />
        <path d="M712 880 C 712 852 706 832 694 816" />
        <path d="M730 886 C 730 858 738 838 752 822" />
      </g>

      {/* Framing trees, cropped by the edges */}
      <g transform="translate(0 896)">
        {NEAR.map(([x, s, c], i) => (
          <Tree key={`n${i}`} x={x} scale={s} crown="#4F9A66" trunk="#5A5140"
            kind={c ? "conifer" : "broadleaf"} />
        ))}
      </g>

      {/* Grass clumps and a few flowers right at the front */}
      <g stroke="#48874F" strokeWidth="3" strokeLinecap="round" fill="none" opacity="0.6">
        <path d="M250 900 C 250 868 242 850 230 836" />
        <path d="M266 900 C 266 872 276 854 290 842" />
        <path d="M278 900 C 278 876 284 862 292 852" />
        <path d="M1286 900 C 1286 870 1278 852 1266 838" />
        <path d="M1302 900 C 1302 874 1312 856 1326 844" />
        <path d="M1314 900 C 1314 878 1320 864 1328 854" />
        <path d="M486 900 C 486 882 480 870 472 860" />
        <path d="M1066 900 C 1066 880 1074 868 1084 858" />
      </g>
      <g fill="#DFBB63" opacity="0.9">
        <circle cx="228" cy="834" r="5" />
        <circle cx="292" cy="840" r="4" />
        <circle cx="1264" cy="836" r="5" />
        <circle cx="1328" cy="842" r="4" />
      </g>
    </svg>
  );
}
