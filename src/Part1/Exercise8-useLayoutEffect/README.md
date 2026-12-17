### Explanation
1. `useLayoutEffect` runs before the browser paints the screen.
2. I used it to measure the height of an information panel.
3. I used `useRef` to access the element.
4. I used the height to adjust its position.
5. It helps avoid visible layout changes before the screen is displayed.