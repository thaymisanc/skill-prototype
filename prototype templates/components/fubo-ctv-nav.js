/*!
 * FuboNav — reusable CTV navigation component (1920×1080 stage).
 * Collapsed icon rail + expanded flyout (labels, profile pill, gradient glow),
 * profile menu (Manage Profiles / Settings / Debug / Sign Out) and its sub-pages.
 * Zero dependencies. Uses --tv-* design tokens when present, with fallbacks.
 *
 * USAGE
 *   const nav = FuboNav.mount(stageEl, {
 *     active: 'home',                       // selected item id (always shown as active)
 *     profile: { name: 'Thaymisan', email: 'you@fubo.tv' },
 *     items: [...],                         // optional; defaults below
 *     onSelect: (id) => {},                 // item chosen with Enter/click (nav collapses first)
 *     toast: (msg) => {},                   // optional; falls back to a built-in toast
 *   });
 *   // in the host's keydown handler:
 *   if (nav.isActive()) { if (nav.handleKey(e.key)) { e.preventDefault(); return; } }
 *   // host moves focus into the nav (e.g. Left on first card, or Esc on content):
 *   nav.focus();
 */
(function (global) {
  var ICONS = {"search": ["<path d=\"M21.7748 20.6875L16.9656 15.8793C18.3595 14.2058 19.0546 12.0594 18.9062 9.88649C18.7579 7.7136 17.7775 5.68155 16.1691 4.21306C14.5607 2.74457 12.448 1.9527 10.2707 2.00219C8.09327 2.05167 6.01878 2.9387 4.47874 4.47874C2.9387 6.01878 2.05167 8.09327 2.00219 10.2707C1.9527 12.448 2.74457 14.5607 4.21306 16.1691C5.68155 17.7775 7.7136 18.7579 9.88649 18.9062C12.0594 19.0546 14.2058 18.3595 15.8793 16.9656L20.6875 21.7748C20.7589 21.8462 20.8437 21.9028 20.937 21.9415C21.0302 21.9801 21.1302 22 21.2312 22C21.3321 22 21.4321 21.9801 21.5254 21.9415C21.6187 21.9028 21.7034 21.8462 21.7748 21.7748C21.8462 21.7034 21.9028 21.6187 21.9415 21.5254C21.9801 21.4321 22 21.3321 22 21.2312C22 21.1302 21.9801 21.0302 21.9415 20.937C21.9028 20.8437 21.8462 20.7589 21.7748 20.6875ZM3.55803 10.4736C3.55803 9.10583 3.96362 7.76878 4.72351 6.63151C5.4834 5.49425 6.56347 4.60787 7.82713 4.08444C9.09078 3.56102 10.4813 3.42407 11.8228 3.69091C13.1643 3.95775 14.3965 4.61639 15.3637 5.58355C16.3308 6.55071 16.9895 7.78295 17.2563 9.12444C17.5231 10.4659 17.3862 11.8564 16.8628 13.1201C16.3393 14.3837 15.453 15.4638 14.3157 16.2237C13.1784 16.9836 11.8414 17.3892 10.4736 17.3892C8.6401 17.3872 6.88228 16.6579 5.5858 15.3614C4.28932 14.0649 3.56006 12.3071 3.55803 10.4736Z\" fill=\"currentColor\"/>", "<path d=\"M10.4738 15.0841C13.02 15.0841 15.0841 13.02 15.0841 10.4738C15.0841 7.92752 13.02 5.86337 10.4738 5.86337C7.92752 5.86337 5.86337 7.92752 5.86337 10.4738C5.86337 13.02 7.92752 15.0841 10.4738 15.0841Z\" fill=\"currentColor\"/>\n<path fill-rule=\"evenodd\" clip-rule=\"evenodd\" d=\"M16.9656 15.8793L21.7748 20.6875C21.8462 20.7589 21.9028 20.8437 21.9415 20.937C21.9801 21.0302 22 21.1302 22 21.2312C22 21.3321 21.9801 21.4321 21.9415 21.5254C21.9028 21.6187 21.8462 21.7034 21.7748 21.7748C21.7034 21.8462 21.6187 21.9028 21.5254 21.9415C21.4321 21.9801 21.3321 22 21.2312 22C21.1302 22 21.0302 21.9801 20.937 21.9415C20.8437 21.9028 20.7589 21.8462 20.6875 21.7748L15.8793 16.9656C14.2058 18.3595 12.0594 19.0546 9.88649 18.9062C7.7136 18.7579 5.68155 17.7775 4.21306 16.1691C2.74457 14.5607 1.9527 12.448 2.00219 10.2707C2.05167 8.09327 2.9387 6.01878 4.47874 4.47874C6.01878 2.9387 8.09327 2.05167 10.2707 2.00219C12.448 1.9527 14.5607 2.74457 16.1691 4.21306C17.7775 5.68155 18.7579 7.7136 18.9062 9.88649C19.0546 12.0594 18.3595 14.2058 16.9656 15.8793ZM4.72351 6.63151C3.96362 7.76878 3.55803 9.10583 3.55803 10.4736C3.56006 12.3071 4.28932 14.0649 5.5858 15.3614C6.88228 16.6579 8.6401 17.3872 10.4736 17.3892C11.8414 17.3892 13.1784 16.9836 14.3157 16.2237C15.453 15.4638 16.3393 14.3837 16.8628 13.1201C17.3862 11.8564 17.5231 10.4659 17.2563 9.12444C16.9895 7.78295 16.3308 6.55071 15.3637 5.58355C14.3965 4.61639 13.1643 3.95775 11.8228 3.69091C10.4813 3.42407 9.09078 3.56102 7.82713 4.08444C6.56347 4.60787 5.4834 5.49425 4.72351 6.63151Z\" fill=\"currentColor\"/>"], "home": ["<path d=\"M20.5153 9.57718L13.0153 2.40597C13.0116 2.40273 13.0082 2.39924 13.005 2.39552C12.7289 2.14102 12.369 2 11.9958 2C11.6225 2 11.2627 2.14102 10.9866 2.39552L10.9763 2.40597L3.48469 9.57718C3.33187 9.71958 3.20989 9.89259 3.12646 10.0852C3.04303 10.2779 2.99997 10.486 3 10.6964V19.4799C3 19.883 3.15804 20.2697 3.43934 20.5548C3.72064 20.8398 4.10218 21 4.5 21H9C9.39782 21 9.77936 20.8398 10.0607 20.5548C10.342 20.2697 10.5 19.883 10.5 19.4799V14.9195H13.5V19.4799C13.5 19.883 13.658 20.2697 13.9393 20.5548C14.2206 20.8398 14.6022 21 15 21H19.5C19.8978 21 20.2794 20.8398 20.5607 20.5548C20.842 20.2697 21 19.883 21 19.4799V10.6964C21 10.486 20.957 10.2779 20.8735 10.0852C20.7901 9.89259 20.6681 9.71958 20.5153 9.57718ZM19.5 19.4799H15V14.9195C15 14.5163 14.842 14.1297 14.5607 13.8446C14.2794 13.5595 13.8978 13.3994 13.5 13.3994H10.5C10.1022 13.3994 9.72064 13.5595 9.43934 13.8446C9.15804 14.1297 9 14.5163 9 14.9195V19.4799H4.5V10.6964L4.51031 10.6869L12 3.51851L19.4906 10.685L19.5009 10.6945L19.5 19.4799Z\" fill=\"currentColor\"/>", "<path d=\"M21 10.6964V19.4799C21 19.883 20.8419 20.2697 20.5606 20.5548C20.2793 20.8398 19.8978 21 19.5 21H15.75C15.3522 21 14.9706 20.8398 14.6893 20.5548C14.408 20.2697 14.25 19.883 14.25 19.4799V15.6795C14.25 15.478 14.171 15.2846 14.0303 15.1421C13.8897 14.9996 13.6989 14.9195 13.5 14.9195H10.5C10.3011 14.9195 10.1103 14.9996 9.96966 15.1421C9.82901 15.2846 9.74999 15.478 9.74999 15.6795V19.4799C9.74999 19.883 9.59196 20.2697 9.31065 20.5548C9.02935 20.8398 8.64782 21 8.24999 21H4.5C4.10217 21 3.72064 20.8398 3.43934 20.5548C3.15804 20.2697 3 19.883 3 19.4799V10.6964C2.99997 10.486 3.04303 10.2779 3.12646 10.0852C3.20989 9.89259 3.33187 9.71958 3.48469 9.57718L10.9847 2.40597L10.995 2.39552C11.2711 2.14102 11.631 2 12.0042 2C12.3775 2 12.7373 2.14102 13.0134 2.39552C13.0166 2.39924 13.0201 2.40273 13.0237 2.40597L20.5237 9.57718C20.675 9.72034 20.7954 9.89367 20.8774 10.0863C20.9593 10.2789 21.0011 10.4866 21 10.6964Z\" fill=\"currentColor\"/>"], "list-rows": ["<path fill-rule=\"evenodd\" clip-rule=\"evenodd\" d=\"M4.5 13.25H19.5C19.8978 13.25 20.2793 13.408 20.5606 13.6894C20.842 13.9706 21 14.3522 21 14.75V18.5C21 18.8978 20.842 19.2794 20.5606 19.5606C20.2793 19.842 19.8978 20 19.5 20H4.5C4.10216 20 3.72066 19.842 3.43936 19.5606C3.15802 19.2794 3 18.8978 3 18.5V14.75C3 14.3522 3.15802 13.9706 3.43936 13.6894C3.72066 13.408 4.10216 13.25 4.5 13.25ZM10.5 18.5H19.5V14.75H10.5V18.5ZM9 18.5V14.75H4.5V18.5H9Z\" fill=\"currentColor\"/>\n<path fill-rule=\"evenodd\" clip-rule=\"evenodd\" d=\"M19.5 5C19.8978 5 20.2793 5.15802 20.5606 5.43936C20.842 5.72061 21 6.1022 21 6.5V10.25C21 10.6478 20.842 11.0294 20.5606 11.3106C20.2793 11.592 19.8978 11.75 19.5 11.75H4.5C4.10216 11.75 3.72066 11.592 3.43936 11.3106C3.15802 11.0294 3 10.6478 3 10.25V6.5C3 6.1022 3.15802 5.72061 3.43936 5.43936C3.72066 5.15802 4.10216 5 4.5 5H19.5ZM10.5 6.5H19.5V10.25H10.5V6.5ZM9 6.5H4.5V10.25H9V6.5Z\" fill=\"currentColor\"/>", "<path fill-rule=\"evenodd\" clip-rule=\"evenodd\" d=\"M19.5 5H4.5C3.67159 5 3 5.67154 3 6.5V10.25C3 11.0785 3.67159 11.75 4.5 11.75H19.5C20.3284 11.75 21 11.0785 21 10.25V6.5C21 5.67154 20.3284 5 19.5 5ZM19.5 6.5H10.5V10.25H19.5V6.5Z\" fill=\"currentColor\"/>\n<path fill-rule=\"evenodd\" clip-rule=\"evenodd\" d=\"M19.5 13.25H4.5C3.67159 13.25 3 13.9215 3 14.75V18.5C3 19.3285 3.67159 20 4.5 20H19.5C20.3284 20 21 19.3285 21 18.5V14.75C21 13.9215 20.3284 13.25 19.5 13.25ZM19.5 14.75H10.5V18.5H19.5V14.75Z\" fill=\"currentColor\"/>"], "tray": ["<path d=\"M9.75 3C9.33579 3 9 3.33579 9 3.75C9 4.16421 9.33579 4.5 9.75 4.5H14.25C14.6642 4.5 15 4.16421 15 3.75C15 3.33579 14.6642 3 14.25 3H9.75Z\" fill=\"currentColor\"/>\n<path d=\"M6 6.75C6 6.33579 6.33579 6 6.75 6H17.25C17.6642 6 18 6.33579 18 6.75C18 7.16421 17.6642 7.5 17.25 7.5H6.75C6.33579 7.5 6 7.16421 6 6.75Z\" fill=\"currentColor\"/>\n<path fill-rule=\"evenodd\" clip-rule=\"evenodd\" d=\"M5.25 9C4.00736 9 3 10.0074 3 11.25V18.75C3 19.9926 4.00736 21 5.25 21H18.75C19.9926 21 21 19.9926 21 18.75V11.25C21 10.0074 19.9926 9 18.75 9H5.25ZM18.75 10.5H5.25C4.83579 10.5 4.5 10.8358 4.5 11.25V18.75C4.5 19.1642 4.83579 19.5 5.25 19.5H18.75C19.1642 19.5 19.5 19.1642 19.5 18.75V11.25C19.5 10.8358 19.1642 10.5 18.75 10.5Z\" fill=\"currentColor\"/>", "<path d=\"M9.75 3C9.33579 3 9 3.33579 9 3.75C9 4.16421 9.33579 4.5 9.75 4.5H14.25C14.6642 4.5 15 4.16421 15 3.75C15 3.33579 14.6642 3 14.25 3H9.75Z\" fill=\"currentColor\"/>\n<path d=\"M6 6.75C6 6.33579 6.33579 6 6.75 6H17.25C17.6642 6 18 6.33579 18 6.75C18 7.16421 17.6642 7.5 17.25 7.5H6.75C6.33579 7.5 6 7.16421 6 6.75Z\" fill=\"currentColor\"/>\n<path d=\"M3 11.25C3 10.0074 4.00736 9 5.25 9H18.75C19.9926 9 21 10.0074 21 11.25V18.75C21 19.9926 19.9926 21 18.75 21H5.25C4.00736 21 3 19.9926 3 18.75V11.25Z\" fill=\"currentColor\"/>"], "trophy": ["<path d=\"M22.4667 5.25H20.1667V4.5C20.1667 4.10218 20.0051 3.72064 19.7176 3.43934C19.43 3.15804 19.04 3 18.6333 3H6.36667C5.96 3 5.56999 3.15804 5.28244 3.43934C4.99488 3.72064 4.83333 4.10218 4.83333 4.5V5.25H2.53333C2.12667 5.25 1.73666 5.40804 1.4491 5.68934C1.16155 5.97064 1 6.35218 1 6.75V8.25C1 9.24456 1.40387 10.1984 2.12276 10.9017C2.47872 11.2499 2.9013 11.5261 3.36638 11.7145C3.83146 11.903 4.32993 12 4.83333 12H5.18313C5.63474 13.4001 6.49582 14.64 7.65994 15.5666C8.82406 16.4931 10.2402 17.0657 11.7333 17.2134V19.5H9.43333C9.23 19.5 9.035 19.579 8.89122 19.7197C8.74744 19.8603 8.66667 20.0511 8.66667 20.25C8.66667 20.4489 8.74744 20.6397 8.89122 20.7803C9.035 20.921 9.23 21 9.43333 21H15.5667C15.77 21 15.965 20.921 16.1088 20.7803C16.2526 20.6397 16.3333 20.4489 16.3333 20.25C16.3333 20.0511 16.2526 19.8603 16.1088 19.7197C15.965 19.579 15.77 19.5 15.5667 19.5H13.2667V17.2106C16.3276 16.9078 18.8672 14.8069 19.791 12H20.1667C21.1833 12 22.1584 11.6049 22.8772 10.9017C23.5961 10.1984 24 9.24456 24 8.25V6.75C24 6.35218 23.8385 5.97064 23.5509 5.68934C23.2633 5.40804 22.8733 5.25 22.4667 5.25ZM4.83333 10.5C4.22334 10.5 3.63832 10.2629 3.20699 9.84099C2.77565 9.41903 2.53333 8.84674 2.53333 8.25V6.75H4.83333V9.75C4.83333 10 4.84579 10.25 4.87071 10.5H4.83333ZM18.6333 9.66562C18.6333 12.9956 15.903 15.7256 12.547 15.75H12.5C10.8733 15.75 9.3133 15.1179 8.16308 13.9926C7.01285 12.8674 6.36667 11.3413 6.36667 9.75V4.5H18.6333V9.66562ZM22.4667 8.25C22.4667 8.84674 22.2243 9.41903 21.793 9.84099C21.3617 10.2629 20.7767 10.5 20.1667 10.5H20.1187C20.1502 10.2229 20.1662 9.9444 20.1667 9.66562V6.75H22.4667V8.25Z\" fill=\"currentColor\"/>", "<path d=\"M22.4667 5.25H20.1667V4.5C20.1667 4.10218 20.0051 3.72064 19.7176 3.43934C19.43 3.15804 19.04 3 18.6333 3H6.36667C5.96 3 5.56999 3.15804 5.28244 3.43934C4.99488 3.72064 4.83333 4.10218 4.83333 4.5V5.25H2.53333C2.12667 5.25 1.73666 5.40804 1.4491 5.68934C1.16155 5.97064 1 6.35218 1 6.75V8.25C1 9.24456 1.40387 10.1984 2.12276 10.9017C2.47872 11.2499 2.9013 11.5261 3.36638 11.7145C3.83146 11.903 4.32993 12 4.83333 12H5.18313C5.63474 13.4001 6.49582 14.64 7.65994 15.5666C8.82406 16.4931 10.2402 17.0657 11.7333 17.2134V19.5H9.43333C9.23 19.5 9.035 19.579 8.89122 19.7197C8.74744 19.8603 8.66667 20.0511 8.66667 20.25C8.66667 20.4489 8.74744 20.6397 8.89122 20.7803C9.035 20.921 9.23 21 9.43333 21H15.5667C15.77 21 15.965 20.921 16.1088 20.7803C16.2526 20.6397 16.3333 20.4489 16.3333 20.25C16.3333 20.0511 16.2526 19.8603 16.1088 19.7197C15.965 19.579 15.77 19.5 15.5667 19.5H13.2667V17.2106C16.3276 16.9078 18.8672 14.8069 19.791 12H20.1667C21.1833 12 22.1584 11.6049 22.8772 10.9017C23.5961 10.1984 24 9.24456 24 8.25V6.75C24 6.35218 23.8385 5.97064 23.5509 5.68934C23.2633 5.40804 22.8733 5.25 22.4667 5.25ZM4.83333 10.5C4.22334 10.5 3.63832 10.2629 3.20699 9.84099C2.77565 9.41903 2.53333 8.84674 2.53333 8.25V6.75H4.83333V9.75C4.83333 10 4.84579 10.25 4.87071 10.5H4.83333ZM22.4667 8.25C22.4667 8.84674 22.2243 9.41903 21.793 9.84099C21.3617 10.2629 20.7767 10.5 20.1667 10.5H20.1187C20.1502 10.2229 20.1662 9.9444 20.1667 9.66562V6.75H22.4667V8.25Z\" fill=\"currentColor\"/>"], "newspaper": ["<path d=\"M5.25 6V17.25C5.25 17.5083 5.20277 17.7611 5.11816 18H19.5C19.6989 18 19.8896 17.9209 20.0303 17.7803C20.1709 17.6396 20.25 17.4489 20.25 17.25V6H5.25ZM16.5 12.75C16.9142 12.75 17.25 13.0858 17.25 13.5C17.25 13.9142 16.9142 14.25 16.5 14.25H9C8.58579 14.25 8.25 13.9142 8.25 13.5C8.25 13.0858 8.58579 12.75 9 12.75H16.5ZM16.5 9.75C16.9142 9.75 17.25 10.0858 17.25 10.5C17.25 10.9142 16.9142 11.25 16.5 11.25H9C8.58579 11.25 8.25 10.9142 8.25 10.5C8.25 10.0858 8.58579 9.75 9 9.75H16.5ZM21.75 17.25C21.75 17.8467 21.5128 18.4189 21.0908 18.8408C20.6689 19.2628 20.0967 19.5 19.5 19.5H3C2.40326 19.5 1.83114 19.2628 1.40918 18.8408C0.987223 18.4189 0.75 17.8467 0.75 17.25V8.25C0.75 7.83579 1.08579 7.5 1.5 7.5C1.91421 7.5 2.25 7.83579 2.25 8.25V17.25C2.25 17.4489 2.32907 17.6396 2.46973 17.7803C2.61038 17.9209 2.80109 18 3 18C3.19891 18 3.38962 17.9209 3.53027 17.7803C3.63565 17.6749 3.70648 17.5414 3.73535 17.3975L3.75 17.25V6C3.75 5.60217 3.90815 5.22076 4.18945 4.93945C4.47076 4.65815 4.85217 4.5 5.25 4.5H20.25C20.6478 4.5 21.0292 4.65815 21.3105 4.93945C21.5919 5.22076 21.75 5.60218 21.75 6V17.25Z\" fill=\"currentColor\"/>", "<path d=\"M20.25 4.5H5.25C4.85218 4.5 4.47064 4.65804 4.18934 4.93934C3.90804 5.22064 3.75 5.60218 3.75 6V17.25C3.75 17.4489 3.67098 17.6397 3.53033 17.7803C3.38968 17.921 3.19891 18 3 18C2.80109 18 2.61032 17.921 2.46967 17.7803C2.32902 17.6397 2.25 17.4489 2.25 17.25V8.25C2.25 8.05109 2.17098 7.86032 2.03033 7.71967C1.88968 7.57902 1.69891 7.5 1.5 7.5C1.30109 7.5 1.11032 7.57902 0.96967 7.71967C0.829018 7.86032 0.75 8.05109 0.75 8.25V17.2603C0.752727 17.8553 0.990983 18.4249 1.41264 18.8446C1.83431 19.2644 2.40505 19.5 3 19.5H19.5C20.0967 19.5 20.669 19.2629 21.091 18.841C21.5129 18.419 21.75 17.8467 21.75 17.25V6C21.75 5.60218 21.592 5.22064 21.3107 4.93934C21.0294 4.65804 20.6478 4.5 20.25 4.5ZM16.5 14.25H9C8.80109 14.25 8.61032 14.171 8.46967 14.0303C8.32902 13.8897 8.25 13.6989 8.25 13.5C8.25 13.3011 8.32902 13.1103 8.46967 12.9697C8.61032 12.829 8.80109 12.75 9 12.75H16.5C16.6989 12.75 16.8897 12.829 17.0303 12.9697C17.171 13.1103 17.25 13.3011 17.25 13.5C17.25 13.6989 17.171 13.8897 17.0303 14.0303C16.8897 14.171 16.6989 14.25 16.5 14.25ZM16.5 11.25H9C8.80109 11.25 8.61032 11.171 8.46967 11.0303C8.32902 10.8897 8.25 10.6989 8.25 10.5C8.25 10.3011 8.32902 10.1103 8.46967 9.96967C8.61032 9.82902 8.80109 9.75 9 9.75H16.5C16.6989 9.75 16.8897 9.82902 17.0303 9.96967C17.171 10.1103 17.25 10.3011 17.25 10.5C17.25 10.6989 17.171 10.8897 17.0303 11.0303C16.8897 11.171 16.6989 11.25 16.5 11.25Z\" fill=\"currentColor\"/>"], "clapperboard": ["<path d=\"M21.24 10.4994H10.4192L20.6701 7.82835C20.7671 7.80311 20.8581 7.75916 20.9378 7.69904C21.0176 7.63891 21.0845 7.56379 21.1346 7.47803C21.1848 7.39226 21.2172 7.29753 21.2301 7.19932C21.243 7.1011 21.236 7.00134 21.2096 6.9058L20.4345 4.09314C20.3278 3.71474 20.0744 3.39304 19.7291 3.19773C19.3838 3.00242 18.9744 2.94922 18.5897 3.04965L4.12295 6.8186C3.93033 6.86795 3.74962 6.95473 3.5914 7.07386C3.43318 7.19299 3.30063 7.34208 3.20151 7.51239C3.10183 7.68062 3.03743 7.8669 3.01214 8.06017C2.98685 8.25344 3.00117 8.44975 3.05426 8.63745L3.76102 11.2082C3.76102 11.2213 3.76102 11.2354 3.76102 11.2495V19.4999C3.76102 19.8978 3.92116 20.2793 4.2062 20.5606C4.49124 20.842 4.87783 21 5.28094 21H20.4801C20.8832 21 21.2698 20.842 21.5548 20.5606C21.8399 20.2793 22 19.8978 22 19.4999V11.2495C22 11.0505 21.9199 10.8598 21.7774 10.7191C21.6349 10.5785 21.4416 10.4994 21.24 10.4994ZM18.9754 4.4991L19.5453 6.56828L17.3966 7.13081L14.7253 5.60823L18.9754 4.4991ZM12.6402 6.14919L15.3114 7.67177L11.8023 8.58589L9.13107 7.06518L12.6402 6.14919ZM5.0976 10.3325L4.52763 8.26243L7.04499 7.60615L9.71624 9.1306L5.0976 10.3325ZM20.4801 19.4999H5.28094V11.9995H20.4801V19.4999Z\" fill=\"currentColor\"/>", "<path d=\"M21.24 10.4994H10.4192L20.6701 7.82835C20.7671 7.80311 20.8581 7.75916 20.9378 7.69904C21.0176 7.63891 21.0845 7.56379 21.1346 7.47803C21.1848 7.39226 21.2172 7.29753 21.2301 7.19932C21.243 7.1011 21.236 7.00134 21.2096 6.9058L20.4345 4.09314C20.3278 3.71474 20.0744 3.39304 19.7291 3.19773C19.3838 3.00242 18.9744 2.94922 18.5897 3.04965L4.12295 6.8186C3.93033 6.86795 3.74962 6.95473 3.5914 7.07386C3.43318 7.19299 3.30063 7.34208 3.20151 7.51239C3.10183 7.68062 3.03743 7.8669 3.01214 8.06017C2.98685 8.25344 3.00117 8.44975 3.05426 8.63745L3.76102 11.2082C3.76102 11.2213 3.76102 11.2354 3.76102 11.2495V19.4999C3.76102 19.8978 3.92116 20.2793 4.2062 20.5606C4.49124 20.842 4.87783 21 5.28094 21H20.4801C20.8832 21 21.2698 20.842 21.5548 20.5606C21.8399 20.2793 22 19.8978 22 19.4999V11.2495C22 11.0505 21.9199 10.8598 21.7774 10.7191C21.6349 10.5785 21.4416 10.4994 21.24 10.4994ZM13.6823 5.87918L16.3545 7.40551L10.7593 8.8634L8.08803 7.33707L13.6823 5.87918Z\" fill=\"currentColor\"/>"], "tv-play": ["<path d=\"M10.8885 6.87562L15.5038 9.87562C15.6094 9.94409 15.6959 10.0369 15.7557 10.1458C15.8156 10.2548 15.8469 10.3764 15.8469 10.5C15.8469 10.6236 15.8156 10.7452 15.7557 10.8542C15.6959 10.9631 15.6094 11.0559 15.5038 11.1244L10.8885 14.1244C10.7726 14.1998 10.6379 14.243 10.4988 14.2496C10.3596 14.2562 10.2213 14.2258 10.0985 14.1617C9.97567 14.0976 9.87302 14.0022 9.80149 13.8856C9.72995 13.7691 9.69222 13.6358 9.69231 13.5V7.5C9.69222 7.36419 9.72995 7.2309 9.80149 7.11436C9.87302 6.99782 9.97567 6.90241 10.0985 6.83831C10.2213 6.77421 10.3596 6.74382 10.4988 6.75039C10.6379 6.75696 10.7726 6.80025 10.8885 6.87562Z\" fill=\"currentColor\"/>\n<path fill-rule=\"evenodd\" clip-rule=\"evenodd\" d=\"M4.30769 3H19.6923C20.3043 3 20.8913 3.23705 21.3241 3.65901C21.7569 4.08097 22 4.65326 22 5.25V15.75C22 16.3467 21.7569 16.919 21.3241 17.341C20.8913 17.7629 20.3043 18 19.6923 18H4.30769C3.69565 18 3.10868 17.7629 2.67591 17.341C2.24313 16.919 2 16.3467 2 15.75V5.25C2 4.65326 2.24313 4.08097 2.67591 3.65901C3.10868 3.23705 3.69565 3 4.30769 3ZM20.2362 16.2803C20.3805 16.1397 20.4615 15.9489 20.4615 15.75V5.25C20.4615 5.05109 20.3805 4.86032 20.2362 4.71967C20.092 4.57902 19.8963 4.5 19.6923 4.5H4.30769C4.10368 4.5 3.90802 4.57902 3.76376 4.71967C3.61951 4.86032 3.53846 5.05109 3.53846 5.25V15.75C3.53846 15.9489 3.61951 16.1397 3.76376 16.2803C3.90802 16.421 4.10368 16.5 4.30769 16.5H19.6923C19.8963 16.5 20.092 16.421 20.2362 16.2803Z\" fill=\"currentColor\"/>\n<path d=\"M15.6209 20.7803C15.7651 20.6397 15.8462 20.4489 15.8462 20.25C15.8462 20.0511 15.7651 19.8603 15.6209 19.7197C15.4766 19.579 15.2809 19.5 15.0769 19.5H8.92308C8.71906 19.5 8.52341 19.579 8.37915 19.7197C8.23489 19.8603 8.15385 20.0511 8.15385 20.25C8.15385 20.4489 8.23489 20.6397 8.37915 20.7803C8.52341 20.921 8.71906 21 8.92308 21H15.0769C15.2809 21 15.4766 20.921 15.6209 20.7803Z\" fill=\"currentColor\"/>", "<path d=\"M15.8462 20.25C15.8462 20.4489 15.7651 20.6397 15.6209 20.7803C15.4766 20.921 15.2809 21 15.0769 21H8.92308C8.71906 21 8.52341 20.921 8.37915 20.7803C8.23489 20.6397 8.15385 20.4489 8.15385 20.25C8.15385 20.0511 8.23489 19.8603 8.37915 19.7197C8.52341 19.579 8.71906 19.5 8.92308 19.5H15.0769C15.2809 19.5 15.4766 19.579 15.6209 19.7197C15.7651 19.8603 15.8462 20.0511 15.8462 20.25ZM22 5.25V15.75C22 16.3467 21.7569 16.919 21.3241 17.341C20.8913 17.7629 20.3043 18 19.6923 18H4.30769C3.69565 18 3.10868 17.7629 2.67591 17.341C2.24313 16.919 2 16.3467 2 15.75V5.25C2 4.65326 2.24313 4.08097 2.67591 3.65901C3.10868 3.23705 3.69565 3 4.30769 3H19.6923C20.3043 3 20.8913 3.23705 21.3241 3.65901C21.7569 4.08097 22 4.65326 22 5.25ZM15.4615 10.5C15.4615 10.3738 15.4288 10.2496 15.3664 10.139C15.3041 10.0284 15.2141 9.93488 15.1048 9.86719L10.874 7.24219C10.7577 7.17015 10.6238 7.12989 10.486 7.12561C10.3483 7.12133 10.212 7.15319 10.0912 7.21786C9.97047 7.28252 9.86974 7.37762 9.79957 7.49322C9.72939 7.60882 9.69235 7.74067 9.69231 7.875V13.125C9.69235 13.2593 9.72939 13.3912 9.79957 13.5068C9.86974 13.6224 9.97047 13.7175 10.0912 13.7821C10.212 13.8468 10.3483 13.8787 10.486 13.8744C10.6238 13.8701 10.7577 13.8298 10.874 13.7578L15.1048 11.1328C15.2141 11.0651 15.3041 10.9716 15.3664 10.861C15.4288 10.7504 15.4615 10.6262 15.4615 10.5Z\" fill=\"currentColor\"/>"]};
  var AV = '<svg viewBox="0 0 40 40"><circle cx="20" cy="20" r="20" fill="#ff3a03"/><path d="M12 20a8 8 0 0 1 16 0M14.5 24.5a8 8 0 0 0 11 0" stroke="#10121a" stroke-width="3.5" fill="none" stroke-linecap="round"/><circle cx="20" cy="20" r="2.6" fill="#10121a"/></svg>';
  var DEFAULT_ITEMS = [
    { id: 'search', label: 'Search', icon: 'search' },
    { id: 'home', label: 'Home', icon: 'home' },
    { id: 'guide', label: 'Guide', icon: 'list-rows' },
    { id: 'mystuff', label: 'My Stuff', icon: 'tray' },
    { id: 'sports', label: 'Sports', icon: 'trophy' },
    { id: 'news', label: 'News', icon: 'newspaper' },
    { id: 'entertainment', label: 'Entertainment', icon: 'clapperboard' }
  ];
  var MENU = ['Manage Profiles', 'Settings', 'Debug', 'Sign Out'];

  var CSS = '\
.fnav-glow{position:absolute;left:-50px;top:0;bottom:0;width:190px;z-index:20;filter:blur(46px);background:linear-gradient(180deg,rgba(30,69,255,0) 6%,#1e45ff 24%,#5a2fd0 38%,#ff3a03 56%,#a52305 74%,rgba(255,58,3,0) 96%);opacity:0;transition:opacity .4s;pointer-events:none}.fnav-glow.on{opacity:.8}\
.fnav-bg{position:absolute;inset:0;background:rgba(8,10,19,.93);opacity:0;pointer-events:none;transition:opacity .3s;z-index:19}.fnav-bg.on{opacity:1}\
.fnav{position:absolute;left:0;top:0;height:1080px;width:var(--tv-nav-width-bar-collapsed,148px);background:var(--tv-nav-color-bg-bar-collapsed,linear-gradient(90deg,#080A13 25%,rgba(6,7,10,.75) 55%,rgba(6,7,10,0) 95%));z-index:20;transition:width .3s cubic-bezier(.2,.8,.2,1)}\
.fnav.x{width:504px;background:transparent}\
.fnav .pa{position:absolute;left:46px;top:68px;width:44px;height:44px;border-radius:50%;transition:all .2s;cursor:pointer}.fnav.x .pa{opacity:0}.fnav .pa svg,.fnav .av svg{width:100%;height:100%;display:block}\
.fnav .pp{position:absolute;left:72px;top:50px;height:82px;padding:0 28px 0 18px;border-radius:500px;background:transparent;display:none;align-items:center;gap:16px;font-size:30px;font-weight:600;color:#fafbff;transition:all .15s;cursor:pointer;z-index:2}\
.fnav.x .pp{display:flex}.fnav.dim .pp{background:rgba(250,251,255,.1)}.fnav .pp.fo{background:#fafbff;color:#080A13}.fnav .av{width:48px;height:48px;flex:none}\
.fnav ul{list-style:none;position:absolute;left:32px;top:262px;display:flex;flex-direction:column;gap:8px;margin:0;padding:0;transition:opacity .2s}.fnav.x ul{left:72px}.fnav.dim ul{opacity:.35}\
.fnav li{display:flex;align-items:center;gap:16px;height:72px;padding:0 16px;border-radius:500px;color:var(--tv-nav-color-icon-nav-item-unselected,#a2a7c0);font-size:28px;font-weight:600;white-space:nowrap;width:72px;overflow:hidden;transition:width .3s,background .15s,color .15s;cursor:pointer}\
.fnav.x li{width:fit-content;min-width:208px;padding:0 36px 0 16px}\
.fnav li svg{width:40px;height:40px;flex:none}.fnav li svg.f{display:none}.fnav li.sel svg.f,.fnav li.fo svg.f{display:block}.fnav li.sel svg.o,.fnav li.fo svg.o{display:none}\
.fnav li.sel{background:var(--tv-nav-color-bg-nav-item-selected,rgba(255,255,255,.1));color:#fafbff}.fnav.x li.sel:not(.fo){background:transparent}\
.fnav li.fo{background:#fafbff;color:#080A13}\
.fnav li span{opacity:0;transition:opacity .2s}.fnav.x li span{opacity:1}\
.fnav-panel{position:absolute;left:0;top:0;width:1920px;height:1080px;z-index:21;opacity:0;pointer-events:none;transition:opacity .3s}.fnav-panel.on{opacity:1;pointer-events:auto}\
.fnav-panel .it{position:absolute;left:507px;top:var(--y);height:64px;padding:0 28px;margin-left:-28px;border-radius:500px;display:flex;align-items:center;font-size:26px;font-weight:600;white-space:nowrap;color:var(--common-color-text-subtle,#c8ccdf);transition:all .15s;cursor:pointer}\
.fnav-panel .it.f{background:#fafbff;color:#080A13}\
.fnav-panel .dv{position:absolute;left:507px;top:915px;width:480px;height:2px;background:var(--tv-nav-color-bg-divider-normal,#242733)}\
.fnav-panel .ver{position:absolute;left:507px;top:930px;font-size:20px;line-height:1.4;color:var(--common-color-text-subtlest,#a2a7c0)}\
.fnav-wm{position:absolute;right:150px;bottom:92px;font-size:72px;font-weight:700;color:#ff3a03;letter-spacing:-.04em;z-index:21;opacity:0;transition:opacity .3s;pointer-events:none}.fnav-wm.on{opacity:1}\
.fnav-pg{position:absolute;inset:0;z-index:45;background:var(--tv-color-bg-elevation-0,#10121a);opacity:0;pointer-events:none;transition:opacity .25s,transform .25s;transform:scale(1.02);color:#fafbff}.fnav-pg.on{opacity:1;pointer-events:auto;transform:none}\
.fnav-pg .ptitle{position:absolute;top:200px;left:0;right:0;text-align:center;font-size:64px;font-weight:600}\
.fnav-pg .pavs{position:absolute;top:340px;left:0;right:0;display:flex;justify-content:center;gap:90px}\
.fnav-pg .pav{display:flex;flex-direction:column;align-items:center;gap:22px;font-size:28px;font-weight:600}\
.fnav-pg .circ{width:200px;height:200px;border-radius:50%;position:relative;display:flex;align-items:center;justify-content:center;transition:box-shadow .15s,transform .15s}.fnav-pg .circ svg{width:100%;height:100%}.fnav-pg .circ.add{background:#1d1f2a;font-size:100px;font-weight:300}\
.fnav-pg .pen{position:absolute;right:-4px;bottom:-4px;width:62px;height:62px;border-radius:50%;background:#fafbff;color:#080A13;border:5px solid #10121a;display:flex;align-items:center;justify-content:center;font-size:28px}\
.fnav-pg .pav.f .circ{box-shadow:0 0 0 6px #fafbff,0 0 0 8px #080A13;transform:scale(1.04)}\
.fnav-pg .pbtn{position:absolute;top:745px;left:50%;transform:translateX(-50%);height:84px;padding:0 44px;border-radius:500px;background:rgba(250,251,255,.1);font-size:30px;font-weight:600;display:flex;align-items:center;transition:all .15s;white-space:nowrap}.fnav-pg .pbtn.f{background:#fafbff;color:#080A13}\
.fnav-pg .spin{position:absolute;left:50%;top:50%;width:70px;height:70px;margin:-35px;border-radius:50%;border:5px solid rgba(250,251,255,.2);border-top-color:#fafbff;animation:fnavspn 1s linear infinite}@keyframes fnavspn{to{transform:rotate(360deg)}}\
.fnav-pg .tabs{position:absolute;top:70px;left:0;right:0;display:flex;justify-content:center;gap:24px}\
.fnav-pg .tb{height:80px;padding:0 40px;border-radius:12px;display:flex;align-items:center;font-size:28px;font-weight:600;transition:all .15s}.fnav-pg .tb.on{background:rgba(250,251,255,.1)}.fnav-pg .tb.f{background:#fafbff;color:#080A13}\
.fnav-pg .body{position:absolute;left:435px;top:190px;width:1062px}.fnav-pg .hn b{display:block;font-size:30px;font-weight:700}.fnav-pg .hn span{font-size:24px;color:#c8ccdf}\
.fnav-pg .cont{position:absolute;right:0;top:-6px;height:84px;padding:0 44px;border-radius:500px;background:rgba(250,251,255,.1);display:flex;align-items:center;font-size:28px;font-weight:600;transition:all .15s}.fnav-pg .cont.f{background:#fafbff;color:#080A13}\
.fnav-pg .lbl{margin-top:96px;font-size:26px;font-weight:700}.fnav-pg .inp{margin-top:16px;height:96px;border-radius:12px;background:#1d1f2a;display:flex;align-items:center;padding:0 32px;font-size:30px}\
.fnav-pg .ft{position:absolute;bottom:90px;left:0;right:0;text-align:center;font-size:24px}\
.fnav-toast{position:absolute;left:50%;bottom:80px;transform:translate(-50%,20px);background:#fafbff;color:#080A13;padding:20px 36px;border-radius:500px;font-size:26px;font-weight:600;opacity:0;transition:all .25s;z-index:60;pointer-events:none}.fnav-toast.on{opacity:1;transform:translate(-50%,0)}';

  function el(html) { var d = document.createElement('div'); d.innerHTML = html.trim(); return d.firstChild; }

  function mount(root, opts) {
    opts = opts || {};
    var items = opts.items || DEFAULT_ITEMS;
    var profile = opts.profile || { name: 'Profile', email: '' };
    var active = opts.active || 'home';
    if (!document.getElementById('fnav-css')) { var st = document.createElement('style'); st.id = 'fnav-css'; st.textContent = CSS; document.head.appendChild(st); }

    var glow = el('<div class="fnav-glow"></div>'), bg = el('<div class="fnav-bg"></div>');
    var nav = el('<nav class="fnav"><div class="pa">' + AV + '</div><div class="pp"><div class="av">' + AV + '</div>' + profile.name + '</div><ul></ul></nav>');
    var panel = el('<div class="fnav-panel">' + MENU.map(function (m, i) { return '<div class="it" style="--y:' + (101 + i * 82) + 'px" data-i="' + i + '">' + m + '</div>'; }).join('') + '<div class="dv"></div><div class="ver">App Version: 12.49.0<br>Player Version: 5.41.0</div></div>');
    var wm = el('<div class="fnav-wm">fubo</div>'), toastEl = el('<div class="fnav-toast"></div>');
    var pgs = {
      mp: el('<div class="fnav-pg"><div class="ptitle">Manage Profiles</div><div class="pavs"><div class="pav" data-i="0"><div class="circ">' + AV + '<span class="pen">&#9998;</span></div><div>' + profile.name + '</div></div><div class="pav" data-i="1"><div class="circ add">+</div><div>Add profile</div></div></div><div class="pbtn" data-i="2">Done Editing</div></div>'),
      ww: el('<div class="fnav-pg"><div class="ptitle">Who&rsquo;s watching?</div><div class="pavs"><div class="pav" data-i="0"><div class="circ">' + AV + '</div><div>' + profile.name + '</div></div><div class="pav" data-i="1"><div class="circ add">+</div><div>Add profile</div></div></div><div class="pbtn" data-i="2">Manage profiles</div></div>'),
      ld: el('<div class="fnav-pg"><div class="spin"></div></div>'),
      st: el('<div class="fnav-pg"><div class="tabs"><div class="tb">Account</div><div class="tb">Product Features</div><div class="tb">Legal</div></div><div class="body"></div><div class="ft">Manage your account at https://www.fubo.tv/account</div></div>')
    };
    [glow, bg, nav, panel, wm, toastEl].concat(Object.keys(pgs).map(function (k) { return pgs[k]; })).forEach(function (n) { root.appendChild(n); });

    var ul = nav.querySelector('ul'), lis = [];
    items.forEach(function (it, i) {
      var li = el('<li><svg class="o" viewBox="0 0 24 24">' + ICONS[it.icon][0] + '</svg><svg class="f" viewBox="0 0 24 24">' + ICONS[it.icon][1] + '</svg><span>' + it.label + '</span></li>');
      li.onclick = function () { s.z = 'nav'; s.nx = true; s.ni = i; enter(); paint(); };
      ul.appendChild(li); lis.push(li);
    });

    var s = { z: 'idle', nx: false, ni: -1, mi: 0, stack: [], pg: { i: 0, t: 0, c: 0 } };
    var pp = nav.querySelector('.pp'), pa = nav.querySelector('.pa'), menuEls = panel.querySelectorAll('.it');
    function toast(m) { if (opts.toast) return opts.toast(m); toastEl.textContent = m; toastEl.classList.add('on'); clearTimeout(toast.h); toast.h = setTimeout(function () { toastEl.classList.remove('on'); }, 1800); }
    function idx(id) { for (var i = 0; i < items.length; i++) if (items[i].id === id) return i; return 0; }
    function pushPg(k) { s.stack.push(k); pgs[k].classList.add('on'); }
    function popPg() { var k = s.stack.pop(); if (k) pgs[k].classList.remove('on'); }

    function paint() {
      var x = s.nx && (s.z === 'nav' || s.z === 'menu'), mn = x && s.z === 'menu';
      nav.classList.toggle('x', x); nav.classList.toggle('dim', mn);
      bg.classList.toggle('on', x); glow.classList.toggle('on', x); wm.classList.toggle('on', x); panel.classList.toggle('on', mn);
      lis.forEach(function (li, i) { li.classList.toggle('sel', items[i].id === active); li.classList.toggle('fo', s.z === 'nav' && i === s.ni); });
      pp.classList.toggle('fo', s.z === 'nav' && s.ni === -1);
      menuEls.forEach(function (e, i) { e.classList.toggle('f', s.z === 'menu' && i === s.mi); });
      pgPaint();
    }
    function pgPaint() {
      ['mp', 'ww'].forEach(function (k) { pgs[k].querySelectorAll('[data-i]').forEach(function (e) { e.classList.toggle('f', +e.dataset.i === s.pg.i); }); });
      var st = pgs.st, t = s.pg.t;
      st.querySelectorAll('.tb').forEach(function (e, i) { e.classList.toggle('on', i === t); e.classList.toggle('f', !s.pg.c && i === t); });
      st.querySelector('.body').innerHTML = t === 0 ? '<div class="hn"><b>Home network</b><span>Your current network is not set as home</span></div><div class="cont' + (s.pg.c ? ' f' : '') + '">Continue</div><div class="lbl">Email</div><div class="inp">' + profile.email + '</div>'
        : t === 1 ? '<div class="hn"><b>Product features</b><span>4K streaming &bull; Cloud DVR &bull; 10 screens &bull; Multiview</span></div>'
        : '<div class="hn"><b>Legal</b><span>Terms of Service &bull; Privacy Policy &bull; Licenses</span></div>';
    }
    function openMenu() { s.z = 'menu'; s.nx = true; s.ni = -1; s.mi = 0; paint(); }
    function close() { s.z = 'idle'; s.nx = false; s.ni = -1; paint(); }
    function enter() {
      if (s.ni === -1) return openMenu();
      var it = items[s.ni]; active = it.id; close(); if (opts.onSelect) opts.onSelect(it.id);
    }
    function menuEnter() {
      var i = s.mi;
      if (i === 0) { s.pg.i = 0; pushPg('mp'); }
      else if (i === 1) { pushPg('ld'); setTimeout(function () { var k = s.stack.indexOf('ld'); if (k < 0) return; s.stack.splice(k, 1); pgs.ld.classList.remove('on'); s.pg.t = 0; s.pg.c = 0; pushPg('st'); paint(); }, 900); }
      else toast(i === 2 ? 'Debug menu — coming soon' : 'Signed out (prototype)');
      if (opts.onMenu) opts.onMenu(MENU[i]);
    }
    function pgKey(top, k) {
      var g = s.pg;
      if (top === 'ld') { if (k === 'Escape' || k === 'Backspace') popPg(); return; }
      if (top === 'mp' || top === 'ww') {
        if (k === 'ArrowLeft' && g.i === 1) g.i = 0; else if (k === 'ArrowRight' && g.i === 0) g.i = 1; else if (k === 'ArrowDown' && g.i < 2) g.i = 2; else if (k === 'ArrowUp' && g.i === 2) g.i = 0;
        else if (k === 'Escape' || k === 'Backspace') popPg();
        else if (k === 'Enter') {
          if (top === 'mp') { if (g.i === 2) { popPg(); g.i = 0; pushPg('ww'); } else toast(g.i ? 'Add profile — coming soon' : 'Edit profile — coming soon'); }
          else if (g.i === 0) { while (s.stack.length) popPg(); close(); toast('Welcome back, ' + profile.name); }
          else if (g.i === 1) toast('Add profile — coming soon'); else { popPg(); g.i = 0; pushPg('mp'); }
        }
        return;
      }
      if (top === 'st') {
        if (k === 'Escape' || k === 'Backspace') popPg();
        else if (g.c) { if (k === 'ArrowUp') g.c = 0; else if (k === 'Enter') toast('Home network set'); }
        else if (k === 'ArrowLeft') g.t = Math.max(0, g.t - 1); else if (k === 'ArrowRight') g.t = Math.min(2, g.t + 1); else if (k === 'ArrowDown' && g.t === 0) g.c = 1;
      }
    }

    pa.onclick = pp.onclick = openMenu;
    menuEls.forEach(function (e) { e.onclick = function () { s.z = 'menu'; s.nx = true; s.mi = +e.dataset.i; menuEnter(); paint(); }; });
    Object.keys(pgs).forEach(function (k) { pgs[k].querySelectorAll('[data-i]').forEach(function (e) { e.onclick = function () { if (s.stack[s.stack.length - 1] !== k) return; s.pg.i = +e.dataset.i; pgKey(k, 'Enter'); paint(); }; }); });

    var api = {
      focus: function (id) { s.z = 'nav'; s.nx = true; s.ni = idx(id || active); paint(); },
      blur: close,
      isActive: function () { return s.z !== 'idle' || s.stack.length > 0; },
      setActive: function (id) { active = id; paint(); },
      handleKey: function (k) {
        if (!api.isActive()) return false;
        if (s.stack.length) { pgKey(s.stack[s.stack.length - 1], k); paint(); return true; }
        if (s.z === 'nav') {
          if (k === 'ArrowDown') s.ni = Math.min(items.length - 1, s.ni + 1);
          else if (k === 'ArrowUp') s.ni = Math.max(-1, s.ni - 1);
          else if (k === 'ArrowRight') { if (s.ni === -1) { s.z = 'menu'; s.mi = 0; } else close(); }
          else if (k === 'Escape' || k === 'Backspace') close();
          else if (k === 'Enter') enter();
        } else if (s.z === 'menu') {
          if (k === 'ArrowDown') s.mi = Math.min(MENU.length - 1, s.mi + 1); else if (k === 'ArrowUp') s.mi = Math.max(0, s.mi - 1);
          else if (k === 'ArrowLeft' || k === 'Escape' || k === 'Backspace') { s.z = 'nav'; s.ni = -1; }
          else if (k === 'Enter') menuEnter();
        }
        paint(); return true;
      },
      el: nav
    };
    paint();
    return api;
  }
  global.FuboNav = { mount: mount, items: DEFAULT_ITEMS };
})(window);
