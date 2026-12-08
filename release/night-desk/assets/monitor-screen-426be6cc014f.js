const WIDTH = 1280;
const HEIGHT = 720;
const CODE_SCALE = 3;
const GAME_SCALE = 1.6;
const LINE_HEIGHT = 42;
const CHARS_PER_SECOND = 22;
const FULL_CODE_HOLD = 5;
const MOBILE_FRAME_RATE = 12;
const START_DELAY = 0.35;
const FIRST_BASELINE = 108;
const CODE_LEFT = 90;
const MONOSPACE = "ui-monospace, 'SFMono-Regular', Consolas, monospace";

function createSurface(scale, createTexture) {
  const canvas = document.createElement('canvas');
  canvas.width = WIDTH * scale;
  canvas.height = HEIGHT * scale;
  const context = canvas.getContext('2d', { alpha: false });
  context.setTransform(scale, 0, 0, scale, 0, 0);
  return { context, texture: createTexture(canvas) };
}

function drawEditor(ctx, code, location, compact, typed, cursor) {
  ctx.fillStyle = '#0b1020';
  ctx.fillRect(0, 0, WIDTH, HEIGHT);
  ctx.fillStyle = '#121a30';
  ctx.fillRect(0, 0, WIDTH, 56);

  ['#ff5f57', '#febc2e', '#28c840'].forEach((color, index) => {
    ctx.fillStyle = color;
    ctx.beginPath();
    ctx.arc(32 + index * 26, 28, 8, 0, Math.PI * 2);
    ctx.fill();
  });

  ctx.fillStyle = '#1a2442';
  ctx.fillRect(130, 10, 228, 46);
  ctx.font = `600 25px ${MONOSPACE}`;
  ctx.fillStyle = '#e2e8f0';
  ctx.fillText('engineer.ts', 155, 40);

  ctx.fillStyle = '#0e1428';
  ctx.fillRect(0, 56, 70, 634);
  const fontSize = compact ? 39 : 34;
  ctx.font = `600 ${fontSize}px ${MONOSPACE}`;
  const longestLine = Math.max(...code.map(line => ctx.measureText(line.map(segment => segment.t).join('')).width));
  const rightInset = compact ? 110 : 28;
  const fittedSize = Math.min(fontSize, Math.floor(fontSize * (WIDTH - CODE_LEFT - rightInset) / longestLine));
  const codeFont = `600 ${fittedSize}px ${MONOSPACE}`;
  let remaining = typed;
  let cursorX = CODE_LEFT;
  let cursorY = FIRST_BASELINE;

  code.forEach((line, lineIndex) => {
    const y = FIRST_BASELINE + lineIndex * LINE_HEIGHT;
    ctx.font = `500 23px ${MONOSPACE}`;
    ctx.fillStyle = '#7786aa';
    ctx.fillText(String(lineIndex + 1).padStart(2, ' '), 16, y);
    ctx.font = codeFont;
    let x = CODE_LEFT;
    for (const segment of line) {
      if (remaining <= 0) break;
      const part = segment.t.slice(0, remaining);
      ctx.fillStyle = segment.c;
      ctx.fillText(part, x, y);
      x += ctx.measureText(part).width;
      remaining -= part.length;
      cursorX = x;
      cursorY = y;
    }
    if (remaining > 1 && lineIndex < code.length - 1) {
      cursorX = CODE_LEFT;
      cursorY = y + LINE_HEIGHT;
    }
    remaining -= 1;
  });

  if (cursor) {
    ctx.fillStyle = '#f2a65a';
    ctx.fillRect(cursorX + 3, cursorY - fittedSize + 7, 12, fittedSize);
  }

  ctx.fillStyle = '#1c58ac';
  ctx.fillRect(0, 684, WIDTH, 36);
  ctx.font = `600 22px ${MONOSPACE}`;
  ctx.fillStyle = '#ffffff';
  ctx.fillText(`main  ·  TypeScript  ·  Ln ${code.length}  ·  ${location}`, 18, 710);
  ctx.textAlign = 'right';
  ctx.fillText(compact ? '▶ Debug Run' : '▶ Click the screen to play Debug Run', WIDTH - 18, 710);
  ctx.textAlign = 'left';
}

function drawPower(ctx, power) {
  if (power >= 0.995) return;

  ctx.fillStyle = `rgba(0,0,0,${Math.min(1, (1 - power) * 1.15)})`;
  ctx.fillRect(0, 0, WIDTH, HEIGHT);
  if (power > 0.03 && power < 0.9) {
    const height = Math.max(3, HEIGHT * power * power * 0.6);
    ctx.fillStyle = `rgba(200,225,255,${0.55 * (1 - power)})`;
    ctx.fillRect(WIDTH * (0.5 - power * 0.5), HEIGHT / 2 - height / 2, WIDTH * power, height);
  }
  if (power <= 0.03) {
    ctx.fillStyle = '#63708b';
    ctx.font = `600 30px ${MONOSPACE}`;
    ctx.textAlign = 'center';
    ctx.fillText('● Standby · click to power on', WIDTH / 2, 372);
    ctx.textAlign = 'left';
  }
}

function wrapMobileStack(code) {
  return code.flatMap(line => {
    const [field, value, punctuation] = line;
    if (field?.t !== '  stack: ' || !value || !punctuation) return [line];

    const stack = JSON.parse(value.t);
    const first = stack.slice(0, 2).map(item => JSON.stringify(item)).join(', ');
    const rest = stack.slice(2).map(item => JSON.stringify(item)).join(', ');
    return [
      [field, { ...value, t: '[' + first + ',' }],
      [{ ...value, t: '    ' + rest + ']' }, punctuation],
    ];
  });
}

export function createMonitorDisplay({ code, totalChars, location, compact, createTexture }) {
  const editorCode = compact ? wrapMobileStack(code) : code;
  const editorChars = compact
    ? editorCode.reduce((total, line) => total + line.reduce((length, part) => length + part.t.length, 1), 0)
    : totalChars;
  const editor = createSurface(CODE_SCALE, createTexture);
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  const cycle = editorChars / CHARS_PER_SECOND + FULL_CODE_HOLD;
  let typingStart;
  let gameSurface;
  let lastEditorFrame;
  const monitor = {
    texture: editor.texture,
    material: null,
    update({ game, power, elapsed, delta }) {
      if (game && power > 0.5) {
        gameSurface ??= createSurface(GAME_SCALE, createTexture);
        game.update(delta);
        game.draw(gameSurface.context);
        drawPower(gameSurface.context, power);
        gameSurface.texture.needsUpdate = true;
        if (monitor.material) monitor.material.map = gameSurface.texture;
        return;
      }

      if (monitor.material) monitor.material.map = editor.texture;
      if (typingStart === undefined && !document.querySelector('.veil[aria-hidden="false"]')) {
        typingStart = elapsed + START_DELAY;
      }
      const typingTime = Math.max(0, elapsed - (typingStart ?? elapsed));
      // Limit 4K texture uploads on phones while the text is being typed.
      const phase = typingTime % cycle;
      const codeTime = compact ? Math.floor(phase * MOBILE_FRAME_RATE) / MOBILE_FRAME_RATE : phase;
      const typed = reducedMotion.matches
        ? editorChars
        : Math.min(editorChars, Math.floor(codeTime * CHARS_PER_SECOND));
      const cursor = power > 0.03 && typed < editorChars && Math.floor(typingTime * 2) % 2 === 0;
      const powerStep = power >= 0.995 ? 1 : power <= 0.03 ? 0 : power;
      const frame = powerStep === 0 ? 'standby' : `${typed}:${cursor}:${powerStep}`;
      if (frame === lastEditorFrame) return;

      drawEditor(editor.context, editorCode, location, compact, typed, cursor);
      drawPower(editor.context, powerStep);
      editor.texture.needsUpdate = true;
      lastEditorFrame = frame;
    },
    dispose() {
      editor.texture.dispose();
      gameSurface?.texture.dispose();
      lastEditorFrame = undefined;
    },
  };
  return monitor;
}
