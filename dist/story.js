(() => {
  const mount = document.querySelector('.story-mount');
  if (!mount) return;
  mount.innerHTML = `
    <div class="story-text">
      <h2><span data-entrance>我想让观众</span><span data-entrance="body">也能参与故事。</span></h2>
      <p data-entrance="detail">在生数科技，我为永乐宫壁画设计数字修复方案，也做过让角色和画风保持一致的创作工具。现在，我在珀乐互动带队研发全模态叙事引擎。</p>
    </div>
    <div class="story-rig">
      <button class="story-badge" type="button" aria-label="徐京徽的工牌。拖动可翻转，松手后摆回正面，点击或按回车可翻面。" aria-pressed="false" aria-describedby="badge-identity">
        <span class="story-badge-side story-badge-front">
          <svg class="badge-cyber-svg" id="badge-identity" viewBox="0 0 260 362" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="徐京徽 · 珀乐互动科技 首席技术官 工牌">
            <defs>
              <clipPath id="badge-outer-clip">
                <path d="M8 22 Q8 8 22 8 L194 8 Q204 8 211.1 15.1 L228.9 32.9 Q236 40 236 50 L236 104 Q236 112 241.7 117.7 L246.3 122.3 Q252 128 252 136 L252 198 Q252 206 246.3 211.7 L241.7 216.3 Q236 222 236 230 L236 234 Q236 242 241.7 247.7 L246.3 252.3 Q252 258 252 266 L252 340 Q252 354 238 354 L54 354 Q44 354 36.9 346.9 L15.1 325.1 Q8 318 8 308 L8 232 Q8 224 13.7 218.3 L20.3 211.7 Q26 206 26 198 L26 142 Q26 134 20.3 128.3 L13.7 121.7 Q8 116 8 108 Z"/>
              </clipPath>
              <clipPath id="badge-inner-clip">
                <path d="M14 24 Q14 14 24 14 L193 14 Q201 14 206.7 19.7 L224.3 37.3 Q230 43 230 51 L230 109 Q230 115 234.2 119.2 L241.8 126.8 Q246 131 246 137 L246 197 Q246 203 241.8 207.2 L234.2 214.8 Q230 219 230 225 L230 239 Q230 245 234.2 249.2 L241.8 256.8 Q246 261 246 267 L246 338 Q246 348 236 348 L55 348 Q47 348 41.3 342.3 L19.7 320.7 Q14 315 14 307 L14 233 Q14 227 18.2 222.8 L27.8 213.2 Q32 209 32 203 L32 137 Q32 131 27.8 126.8 L18.2 117.2 Q14 113 14 107 Z"/>
              </clipPath>
              <mask id="badge-portrait-cutout" maskUnits="userSpaceOnUse" x="0" y="0" width="1859" height="846" style="mask-type:alpha">
                <image href="/assets/xu-jinghui-mask.png" width="1859" height="846"/>
              </mask>
              <mask id="badge-slot-punch">
                <rect width="260" height="362" fill="#fff"/>
                <rect x="107" y="21.5" width="46" height="10.5" rx="5.25" fill="#000"/>
              </mask>
              <linearGradient id="badge-chassis-bg" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stop-color="#3a3d45"/>
                <stop offset="42%" stop-color="#22242a"/>
                <stop offset="100%" stop-color="#141519"/>
              </linearGradient>
              <linearGradient id="badge-rail-sheen" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stop-color="#ffffff" stop-opacity=".22"/>
                <stop offset="46%" stop-color="#d4d7de" stop-opacity=".04"/>
                <stop offset="100%" stop-color="#ffffff" stop-opacity=".14"/>
              </linearGradient>
              <linearGradient id="badge-window-bg" x1="15%" y1="0%" x2="85%" y2="100%">
                <stop offset="0%" stop-color="#dadcd9"/>
                <stop offset="56%" stop-color="#c6c8c6"/>
                <stop offset="100%" stop-color="#b1b3b2"/>
              </linearGradient>
              <linearGradient id="badge-outer-stroke" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stop-color="#ffffff" stop-opacity=".62"/>
                <stop offset="50%" stop-color="#c8ccd4" stop-opacity=".24"/>
                <stop offset="100%" stop-color="#ffffff" stop-opacity=".5"/>
              </linearGradient>
              <linearGradient id="badge-plate-grad" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stop-color="#25272e"/>
                <stop offset="60%" stop-color="#18191e"/>
                <stop offset="100%" stop-color="#111216"/>
              </linearGradient>
              <linearGradient id="badge-sweep-grad" x1="0%" y1="0%" x2="100%" y2="16%">
                <stop offset="0%" stop-color="#ffffff" stop-opacity="0"/>
                <stop offset="32%" stop-color="#ffffff" stop-opacity="0"/>
                <stop offset="45%" stop-color="#ffffff" stop-opacity=".16"/>
                <stop offset="50%" stop-color="#ffffff" stop-opacity=".62"/>
                <stop offset="55%" stop-color="#ffffff" stop-opacity=".18"/>
                <stop offset="68%" stop-color="#ffffff" stop-opacity="0"/>
                <stop offset="100%" stop-color="#ffffff" stop-opacity="0"/>
              </linearGradient>
              <filter id="badge-sticker-shadow" x="-20%" y="-20%" width="140%" height="140%">
                <feDropShadow dx="0" dy="2" stdDeviation="2.5" flood-color="#08090c" flood-opacity=".28"/>
              </filter>
            </defs>

            <g mask="url(#badge-slot-punch)">
              <!-- Outer metallic titanium shell -->
              <g clip-path="url(#badge-outer-clip)">
                <rect width="260" height="362" fill="url(#badge-chassis-bg)"/>
                <rect width="260" height="362" fill="url(#badge-rail-sheen)"/>
              </g>

              <!-- Full sculpted inner studio glass aperture -->
              <g clip-path="url(#badge-inner-clip)">
                <rect width="260" height="362" fill="url(#badge-window-bg)"/>
                <!-- Portrait centered heroically inside frame -->
                <g transform="translate(-330.5 54) scale(0.345)">
                  <g mask="url(#badge-portrait-cutout)">
                    <image href="/assets/xu-jinghui.jpeg" width="1859" height="846"/>
                  </g>
                </g>

                <!-- Top-right stepped titanium bridge flange (holds lanyard slot cleanly) -->
                <path d="M88 10 H236 V54 L202 36 H104 Z" fill="url(#badge-plate-grad)" fill-opacity=".92"/>
                <path d="M88 10 L104 36 H202 L236 54" fill="none" stroke="#ffffff" stroke-opacity=".34" stroke-width="1"/>
                <g transform="translate(165 20.8) scale(0.052)" fill="#f4f5f7" fill-opacity=".86">
                  <path d="M 27.70 36.49 A 15.80 15.80 0 0 0 27.70 56.80 L 53.22 87.22 A 15.80 15.80 0 0 0 77.43 87.22 L 83.17 80.38 A 15.80 15.80 0 0 0 83.17 60.06 L 57.65 29.64 A 15.80 15.80 0 0 0 33.44 29.64 L 27.70 36.49 Z"/>
                  <path d="M 27.70 173.63 A 15.80 15.80 0 0 0 27.70 193.95 L 33.44 200.80 A 15.80 15.80 0 0 0 57.65 200.80 L 178.47 56.80 A 15.80 15.80 0 0 0 178.47 36.49 L 172.73 29.64 A 15.80 15.80 0 0 0 148.52 29.64 L 27.70 173.63 Z"/>
                  <path d="M 122.99 150.06 A 15.80 15.80 0 0 0 122.99 170.38 L 148.52 200.80 A 15.80 15.80 0 0 0 172.73 200.80 L 293.55 56.80 A 15.80 15.80 0 0 0 293.55 36.49 L 287.80 29.64 A 15.80 15.80 0 0 0 263.60 29.64 L 163.07 149.44 A 3.20 3.20 0 0 1 158.17 149.44 L 150.63 140.46 A 12.78 12.78 0 0 0 131.05 140.46 L 122.99 150.06 Z"/>
                  <path d="M 269.54 112.56 A 15.80 15.80 0 0 0 269.54 132.88 L 284.46 150.66 A 3.20 3.20 0 0 1 284.46 154.78 L 268.64 173.63 A 15.80 15.80 0 0 0 268.64 193.95 L 274.38 200.80 A 15.80 15.80 0 0 0 298.59 200.80 L 419.41 56.80 A 15.80 15.80 0 0 0 419.41 36.49 L 413.67 29.64 A 15.80 15.80 0 0 0 389.46 29.64 L 315.01 118.37 A 3.20 3.20 0 0 1 310.11 118.37 L 299.49 105.72 A 15.80 15.80 0 0 0 275.28 105.72 L 269.54 112.56 Z"/>
                </g>

                <!-- Upper-left crisp rounded QR code -->
                <g filter="url(#badge-sticker-shadow)">
                  <rect x="24" y="42" width="34" height="34" rx="7" fill="#f7f8f9"/>
                  <g transform="translate(28.5 46.5)" fill="#18191d" shape-rendering="crispEdges">
                    <path d="M0 0h7v7H0zm1 1v5h5V1zm1 1h3v3H2zm16-2h7v7h-7zm1 1v5h5V1zm1 1h3v3h-3zM0 18h7v7H0zm1 1v5h5v-5zm1 1h3v3H2zM9 0h2v2H9zm4 0h2v1h-2zm-2 2h2v2h-2zm4 1h2v3h-2zM9 4h1v3H9zm2 2h3v1h-3zm4 1h2v2h-2zM0 9h2v2H0zm3 0h3v1H3zm5 0h2v3H8zm4 0h3v2h-3zm5 0h2v1h-2zm4 0h4v2h-4zM1 12h3v2H1zm4-1h2v2H5zm5 2h2v2h-2zm4-1h2v3h-2zm3 0h3v2h-3zm5 1h3v2h-3zM0 15h3v1H0zm4 0h4v2H4zm5 1h2v1H9zm3-1h2v2h-2zm4 1h2v2h-2zm4-1h2v3h-2zm3 1h2v2h-2zM9 18h2v3H9zm3 0h3v2h-3zm5 1h2v2h-2zm3 0h3v1h-3zM11 21h2v2h-2zm4-1h2v4h-2zm3 2h3v3h-3zm4-1h3v2h-3zM9 23h2v2H9zm4 0h2v2h-2zm9 1h3v1h-3z"/>
                  </g>
                </g>

                <!-- Minimal right-side vertical telemetry -->
                <g transform="translate(216 58) rotate(90)" font-family="ui-monospace, SFMono-Regular, Menlo, Consolas, monospace">
                  <text x="0" y="0" font-size="5.2" letter-spacing="1.4" fill="#4f525a" font-weight="600">CTO · 2025.09</text>
                </g>

                <!-- Bottom-left angled titanium nameplate flange (clean inset safe from left diagonal bevel) -->
                <path d="M10 292 H172 Q182 292 189 299 L238 352 H10 Z" fill="url(#badge-plate-grad)" fill-opacity=".95"/>
                <path d="M10 292 H172 Q182 292 189 299 L238 352" fill="none" stroke="#ffffff" stroke-opacity=".38" stroke-width="1.05"/>
                <g fill="#9ea2ac">
                  <circle cx="48" cy="301" r="1.1"/><circle cx="53" cy="301" r="1.1"/><circle cx="58" cy="301" r="1.1"/><circle cx="63" cy="301" r="1.1"/>
                </g>
                <g transform="translate(48 322)" font-family="Helvetica Neue, PingFang SC, Microsoft YaHei, sans-serif">
                  <text x="0" y="0" fill="#f7f8fa" font-size="17.5" font-weight="600" letter-spacing="-.2">徐京徽<tspan dx="6.5" fill="#9ea2ac" font-size="7" font-weight="500" letter-spacing="1">JINGHUI XU</tspan></text>
                  <text x="0" y="15.5" fill="#cfd2da" font-size="7.2" font-weight="400" letter-spacing=".5">珀乐互动科技 · 首席技术官</text>
                </g>

                <!-- Dynamic specular shine on drag/tilt -->
                <rect class="badge-cyber-glint" width="260" height="362" fill="url(#badge-rail-sheen)"/>
              </g>

              <!-- Diagonal specular light reflection beam triggered on scroll entry -->
              <g clip-path="url(#badge-outer-clip)" pointer-events="none">
                <rect class="badge-sweep-beam" x="-260" y="-90" width="240" height="540" fill="url(#badge-sweep-grad)"/>
              </g>

              <!-- Double CNC silver-chrome contour rims & slot ring -->
              <path d="M14 24 Q14 14 24 14 L193 14 Q201 14 206.7 19.7 L224.3 37.3 Q230 43 230 51 L230 109 Q230 115 234.2 119.2 L241.8 126.8 Q246 131 246 137 L246 197 Q246 203 241.8 207.2 L234.2 214.8 Q230 219 230 225 L230 239 Q230 245 234.2 249.2 L241.8 256.8 Q246 261 246 267 L246 338 Q246 348 236 348 L55 348 Q47 348 41.3 342.3 L19.7 320.7 Q14 315 14 307 L14 233 Q14 227 18.2 222.8 L27.8 213.2 Q32 209 32 203 L32 137 Q32 131 27.8 126.8 L18.2 117.2 Q14 113 14 107 Z" fill="none" stroke="#ffffff" stroke-opacity=".46" stroke-width=".95"/>
              <path d="M8 22 Q8 8 22 8 L194 8 Q204 8 211.1 15.1 L228.9 32.9 Q236 40 236 50 L236 104 Q236 112 241.7 117.7 L246.3 122.3 Q252 128 252 136 L252 198 Q252 206 246.3 211.7 L241.7 216.3 Q236 222 236 230 L236 234 Q236 242 241.7 247.7 L246.3 252.3 Q252 258 252 266 L252 340 Q252 354 238 354 L54 354 Q44 354 36.9 346.9 L15.1 325.1 Q8 318 8 308 L8 232 Q8 224 13.7 218.3 L20.3 211.7 Q26 206 26 198 L26 142 Q26 134 20.3 128.3 L13.7 121.7 Q8 116 8 108 Z" fill="none" stroke="url(#badge-outer-stroke)" stroke-width="1.35"/>
              <rect x="107" y="21.5" width="46" height="10.5" rx="5.25" fill="none" stroke="#ffffff" stroke-opacity=".42" stroke-width="1"/>
            </g>

            <!-- Subtle vertical micro mark floating in left recessed waist cutout -->
            <text x="15" y="170" text-anchor="middle" transform="rotate(90 15 170)" fill="#b4b8c2" fill-opacity=".68" font-family="ui-monospace, SFMono-Regular, Menlo, sans-serif" font-size="6.4" letter-spacing="2.2">AI · 01</text>
          </svg>
        </span>
        <span class="story-badge-side story-badge-back" aria-hidden="true">
          <svg class="badge-cyber-svg" id="badge-reverse" viewBox="0 0 260 362" xmlns="http://www.w3.org/2000/svg">
            <defs>
              <clipPath id="badge-back-clip">
                <path transform="translate(260 0) scale(-1 1)" d="M8 22 Q8 8 22 8 L194 8 Q204 8 211.1 15.1 L228.9 32.9 Q236 40 236 50 L236 104 Q236 112 241.7 117.7 L246.3 122.3 Q252 128 252 136 L252 198 Q252 206 246.3 211.7 L241.7 216.3 Q236 222 236 230 L236 234 Q236 242 241.7 247.7 L246.3 252.3 Q252 258 252 266 L252 340 Q252 354 238 354 L54 354 Q44 354 36.9 346.9 L15.1 325.1 Q8 318 8 308 L8 232 Q8 224 13.7 218.3 L20.3 211.7 Q26 206 26 198 L26 142 Q26 134 20.3 128.3 L13.7 121.7 Q8 116 8 108 Z"/>
              </clipPath>
              <mask id="badge-back-slot">
                <rect width="260" height="362" fill="#fff"/>
                <rect x="107" y="21.5" width="46" height="10.5" rx="5.25" fill="#000"/>
              </mask>
              <linearGradient id="badge-back-bg" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stop-color="#2e3036"/>
                <stop offset="45%" stop-color="#1d1e23"/>
                <stop offset="100%" stop-color="#131418"/>
              </linearGradient>
              <linearGradient id="badge-back-stroke" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stop-color="#ffffff" stop-opacity=".55"/>
                <stop offset="50%" stop-color="#c8ccd4" stop-opacity=".22"/>
                <stop offset="100%" stop-color="#ffffff" stop-opacity=".44"/>
              </linearGradient>
            </defs>
            <g mask="url(#badge-back-slot)">
              <g clip-path="url(#badge-back-clip)">
                <rect width="260" height="362" fill="url(#badge-back-bg)"/>
                <g transform="translate(182.4 48) scale(0.070)" fill="#f7f8fa" fill-opacity=".90">
                  <path d="M 27.70 36.49 A 15.80 15.80 0 0 0 27.70 56.80 L 53.22 87.22 A 15.80 15.80 0 0 0 77.43 87.22 L 83.17 80.38 A 15.80 15.80 0 0 0 83.17 60.06 L 57.65 29.64 A 15.80 15.80 0 0 0 33.44 29.64 L 27.70 36.49 Z"/>
                  <path d="M 27.70 173.63 A 15.80 15.80 0 0 0 27.70 193.95 L 33.44 200.80 A 15.80 15.80 0 0 0 57.65 200.80 L 178.47 56.80 A 15.80 15.80 0 0 0 178.47 36.49 L 172.73 29.64 A 15.80 15.80 0 0 0 148.52 29.64 L 27.70 173.63 Z"/>
                  <path d="M 122.99 150.06 A 15.80 15.80 0 0 0 122.99 170.38 L 148.52 200.80 A 15.80 15.80 0 0 0 172.73 200.80 L 293.55 56.80 A 15.80 15.80 0 0 0 293.55 36.49 L 287.80 29.64 A 15.80 15.80 0 0 0 263.60 29.64 L 163.07 149.44 A 3.20 3.20 0 0 1 158.17 149.44 L 150.63 140.46 A 12.78 12.78 0 0 0 131.05 140.46 L 122.99 150.06 Z"/>
                  <path d="M 269.54 112.56 A 15.80 15.80 0 0 0 269.54 132.88 L 284.46 150.66 A 3.20 3.20 0 0 1 284.46 154.78 L 268.64 173.63 A 15.80 15.80 0 0 0 268.64 193.95 L 274.38 200.80 A 15.80 15.80 0 0 0 298.59 200.80 L 419.41 56.80 A 15.80 15.80 0 0 0 419.41 36.49 L 413.67 29.64 A 15.80 15.80 0 0 0 389.46 29.64 L 315.01 118.37 A 3.20 3.20 0 0 1 310.11 118.37 L 299.49 105.72 A 15.80 15.80 0 0 0 275.28 105.72 L 269.54 112.56 Z"/>
                </g>
                <g transform="translate(46 112)" font-family="Helvetica Neue, PingFang SC, Microsoft YaHei, sans-serif">
                  <text x="0" y="0" fill="#8f939d" font-size="6.4" font-weight="500" letter-spacing="2">AI &amp; CREATION</text>
                  <text x="0" y="34" fill="#f7f8fa" font-size="20" font-weight="400" letter-spacing="-.4">从模型前沿，</text>
                  <text x="0" y="63" fill="#f7f8fa" font-size="20" font-weight="400" letter-spacing="-.4">走向真实的创造。</text>
                  <text x="0" y="95" fill="#adb1ba" font-size="10" font-weight="400" letter-spacing=".4">多模态模型与互动叙事</text>
                </g>
                <line x1="46" y1="290" x2="212" y2="290" stroke="#ffffff" stroke-opacity=".16" stroke-width=".9"/>
                <text x="46" y="316" fill="#f7f8fa" font-family="Helvetica Neue, PingFang SC, sans-serif" font-size="13" font-weight="500">徐京徽</text>
                <text x="212" y="316" text-anchor="end" fill="#a5a9b2" font-family="Times New Roman, Georgia, serif" font-size="11.5" letter-spacing=".3">Jinghui Xu</text>
              </g>
              <path transform="translate(260 0) scale(-1 1)" d="M14 24 Q14 14 24 14 L193 14 Q201 14 206.7 19.7 L224.3 37.3 Q230 43 230 51 L230 109 Q230 115 234.2 119.2 L241.8 126.8 Q246 131 246 137 L246 197 Q246 203 241.8 207.2 L234.2 214.8 Q230 219 230 225 L230 239 Q230 245 234.2 249.2 L241.8 256.8 Q246 261 246 267 L246 338 Q246 348 236 348 L55 348 Q47 348 41.3 342.3 L19.7 320.7 Q14 315 14 307 L14 233 Q14 227 18.2 222.8 L27.8 213.2 Q32 209 32 203 L32 137 Q32 131 27.8 126.8 L18.2 117.2 Q14 113 14 107 Z" fill="none" stroke="#ffffff" stroke-opacity=".28" stroke-width=".9"/>
              <path transform="translate(260 0) scale(-1 1)" d="M8 22 Q8 8 22 8 L194 8 Q204 8 211.1 15.1 L228.9 32.9 Q236 40 236 50 L236 104 Q236 112 241.7 117.7 L246.3 122.3 Q252 128 252 136 L252 198 Q252 206 246.3 211.7 L241.7 216.3 Q236 222 236 230 L236 234 Q236 242 241.7 247.7 L246.3 252.3 Q252 258 252 266 L252 340 Q252 354 238 354 L54 354 Q44 354 36.9 346.9 L15.1 325.1 Q8 318 8 308 L8 232 Q8 224 13.7 218.3 L20.3 211.7 Q26 206 26 198 L26 142 Q26 134 20.3 128.3 L13.7 121.7 Q8 116 8 108 Z" fill="none" stroke="url(#badge-back-stroke)" stroke-width="1.35"/>
              <rect x="107" y="21.5" width="46" height="10.5" rx="5.25" fill="none" stroke="#ffffff" stroke-opacity=".42" stroke-width="1"/>
            </g>
          </svg>
        </span>
      </button>
      <svg class="story-cord" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" focusable="false">
        <defs>
          <linearGradient id="strap-socket-finish" x2="0" y2="1" gradientUnits="objectBoundingBox">
            <stop stop-color="#413e43"/>
            <stop offset=".28" stop-color="#27252a"/>
            <stop offset="1" stop-color="#141316"/>
          </linearGradient>
        </defs>
        <path class="story-strap" fill="none" stroke="#030204"></path>
        <g class="story-stitching"></g>
        <g class="story-strap-socket">
          <path d="M-13 3H-11.8V1H11.8V3H13a3.4 3.4 0 0 0 0-6.8h-26a3.4 3.4 0 0 0 0 6.8Z" fill="url(#strap-socket-finish)"/>
          <path d="M-12.1 2V1Q-12.1 .3-11.4 .3h22.8q.7 0 .7 .7v1" fill="none" stroke="#050406" stroke-width="1.2"/>
        </g>
      </svg>
      <svg class="story-hardware" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" focusable="false">
        <g class="story-clasp" fill="none" stroke-linecap="round" stroke-linejoin="round">
          <path class="story-tether" stroke="#332f34"/>
          <path class="story-tether-core" stroke="#09080a"/>
          <g class="story-swivel">
            <path d="M0 -2.8 C-3.5 -2.8 -4.8 .3 -3.9 4.6 C-3 8.7 .2 10.4 2.7 8.2 C5.5 5.7 4.8 .7 3.1 -1.4" stroke="#353139" stroke-width="3.9"/>
            <path d="M-1.5 -2.5 C-4 -1.8 -4.5 1 -3.7 4.9" stroke="#807883" stroke-width=".95"/>
          </g>
          <g class="story-ring">
            <path d="M0 0 H-13.2 Q-18.5 0 -18.5 5.8 V10.2 C-18.5 17.7 -10.8 21 0 21 S18.5 17.7 18.5 10.2 V5.8 Q18.5 0 13.2 0 Z" stroke="#48444b" stroke-width="4.2"/>
            <path d="M-8.8 -.7 H-13.2 Q-19.2 -.7 -19.2 5.8 V10.2 Q-19.2 15.5 -15.4 18 M11.4 19.2 Q18.9 16.8 18.9 10.2 V6" stroke="#928a93" stroke-width="1.05"/>
            <g class="story-webbing-fold">
              <path d="M-11.7 -3.7 H11.7 V.2 Q11.7 2.3 9.6 2.3 H-9.6 Q-11.7 2.3 -11.7 .2 Z" fill="#0b0a0d"/>
              <path d="M-9.8 -2 H9.8" stroke="#302c33" stroke-width=".75" stroke-dasharray="1.1 1.72"/>
            </g>
          </g>
          <circle class="story-tether-knot" fill="#080709"/>
        </g>
      </svg>
    </div>`;

  const section = mount.closest('.story-section');
  const rig = mount.querySelector('.story-rig');
  const badge = mount.querySelector('.story-badge');
  const ribbon = window.createStoryRibbon(rig);
  const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)');
  const motion = window.storyMotion;
  const clamp = (v, lo, hi) => Math.max(lo, Math.min(hi, v));
  const radians = Math.PI / 180;
  const signedAngle = a => ((a % 360) + 540) % 360 - 180;
  const smooth = t => { t = clamp(t, 0, 1); return t * t * (3 - 2 * t); };
  const neutral = { x: 0, y: 0, roll: 0, yaw: 0, scale: 1, shine: 0 };
  const pose = { ...neutral };
  let width, height, unit, baseX, baseY, anchorY, perspective;
  let frame = 0, lastFrame = 0;
  let active = null, grip = null;
  let visible = false, entered = false;
  let extended = false, reverseVisible = false;

  // Keep the same DOM and coordinate system throughout capture and return.
  // Only the section's paint order changes when the badge crosses into Works.
  function extend(value) {
    if (extended === value) return;
    extended = value;
    section.classList.toggle('badge-in-motion', value);
  }
  let sectionObserver = null, revealRatio = 0;

  function paint(dt, resetCord = false) {
    if (!width) return;
    const x = baseX + pose.x * unit, y = baseY + pose.y * unit;
    badge.style.transform = 'translate3d(' + (x - width / 2) + 'px,' + (y - height * .08) +
      'px,0) perspective(' + perspective + 'px) rotateZ(' + pose.roll + 'deg) rotateY(' +
      pose.yaw + 'deg) scale(' + pose.scale + ')';
    const cos = Math.cos(pose.yaw * radians);
    announceFace(cos < 0);
    badge.style.setProperty('--badge-edge-light', Math.abs(Math.sin(pose.yaw * radians)).toFixed(3));
    badge.style.setProperty('--badge-glint', (.88 * Math.pow(Math.max(0, -cos), 11)).toFixed(3));
    badge.style.setProperty('--badge-front-shine', pose.shine.toFixed(3));
    ribbon.render({ anchorX: baseX, anchorY, x, y, roll: pose.roll, yaw: pose.yaw, held: Boolean(grip),
      width, restLength: baseY - anchorY - 78 * unit }, dt, resetCord);
  }

  function measure() {
    const rect = rig.getBoundingClientRect();
    const compact = rect.width <= 680;
    width = badge.offsetWidth;
    height = badge.offsetHeight;
    if (!width) return;
    unit = width / 231;
    perspective = Math.max(710, width * 5);
    const sectionStyle = getComputedStyle(section);
    const rightInset = parseFloat(sectionStyle.paddingRight);
    baseX = Math.min(rect.width * (compact ? .75 : .805), rect.width - width / 2 - rightInset);
    anchorY = compact ? mount.querySelector('.story-text').getBoundingClientRect().bottom - rect.top + 32 : 8 * unit;
    rig.querySelector('.story-strap-socket').setAttribute('transform', 'translate(' + baseX + ' ' + anchorY + ') scale(' + unit + ')');
    baseY = compact ? Math.max(anchorY + 130, rect.height - height - parseFloat(sectionStyle.paddingBottom)) : rect.height * .508;
    if (grip) { grip.left = rect.left; grip.top = rect.top; }
    watchSection(Math.min(.485, .485 * innerHeight / Math.max(rect.height, 1)));
    ribbon.resize(width);
    paint(1 / 60, true);
  }

  function wake() {
    if ((visible || extended) && !document.hidden && !frame) frame = requestAnimationFrame(tick);
  }

  function announceFace(reverse) {
    if (reverseVisible === reverse) return;
    reverseVisible = reverse;
    badge.setAttribute('aria-pressed', String(reverse));
    badge.setAttribute('aria-describedby', reverse ? 'badge-reverse' : 'badge-identity');
    badge.querySelector('.story-badge-front').setAttribute('aria-hidden', String(reverse));
    badge.querySelector('.story-badge-back').setAttribute('aria-hidden', String(!reverse));
  }

  function play(duration, sample, target = neutral) {
    active = { start: performance.now(), duration, sample, target: { ...target } };
    sample(0);
    wake();
  }

  function rest(target = neutral) {
    active = null;
    Object.assign(pose, target);
    if (!grip) extend(false);
    paint(1 / 60, true);
  }

  function intro() {
    entered = true;
    if (reduceMotion.matches) rest();
    else play(2.63, t => {
      const [x, y, roll] = motion.entrance(t);
      Object.assign(pose, { x, y, roll, yaw: -12 * Math.exp(-t * 2) });
    });
    paint(1 / 60, true);
    rig.style.visibility = 'visible';
  }

  // Project the actual grab point through the same transform as the badge.
  // On a second grab, its current tilt can unwind without sliding under the hand.
  function project(u, v, roll, yaw, scale) {
    const b = yaw * radians, a = roll * radians;
    const k = scale / (1 + u * scale * Math.sin(b) / (perspective / unit));
    const x = u * Math.cos(b) * k, y = v * k;
    return { x: x * Math.cos(a) - y * Math.sin(a), y: x * Math.sin(a) + y * Math.cos(a) };
  }

  function updateGrip(now) {
    const g = grip;
    const dx = (g.cx - g.startX) / unit;
    const dy = (g.cy - g.startY) / unit;
    const pull = g.distance < 5 ? 0 : -dx + dy * g.verticalTorque;
    const targetYaw = g.yaw + 154 * Math.tanh(pull / 133);
    const dt = clamp((now - g.updatedAt) / 1000, 0, .12);
    g.updatedAt = now;
    if (reduceMotion.matches) {
      pose.yaw = targetYaw;
      g.yawVelocity = 0;
    } else {
      // A critically damped twist tracks the hand and retains angular momentum on release.
      const stiffness = 25;
      const error = pose.yaw - targetYaw;
      const slope = g.yawVelocity + stiffness * error;
      const decay = Math.exp(-stiffness * dt);
      pose.yaw = targetYaw + (error + slope * dt) * decay;
      g.yawVelocity = (g.yawVelocity - stiffness * slope * dt) * decay;
    }
    g.turning = Math.abs(pose.yaw - targetYaw) > .035 || Math.abs(g.yawVelocity) > .4;
    const t = reduceMotion.matches ? 1 : smooth((now - g.downAt) / 160);
    pose.roll = g.roll * (1 - t);
    pose.scale = g.scale + (.987 - g.scale) * t;
    pose.shine = g.shine * (1 - t);
    const offset = project(g.u, g.v, pose.roll, pose.yaw, pose.scale);
    pose.x = (g.cx - g.left - baseX) / unit - offset.x - g.residualX * (1 - t);
    pose.y = (g.cy - g.top - baseY) / unit - offset.y - g.residualY * (1 - t);
  }

  function tick(now) {
    frame = 0;
    if ((!visible && !extended) || document.hidden) { lastFrame = 0; return; }
    const dt = lastFrame ? (now - lastFrame) / 1000 : 1 / 60;
    lastFrame = now;
    if (grip) updateGrip(now);
    else if (active) {
      const t = Math.max(0, (now - active.start) / 1000);
      if (t >= active.duration) {
        Object.assign(pose, active.target);
        active = null;
      } else active.sample(t);
    }
    paint(dt, reduceMotion.matches);
    if (active || !ribbon.settled() || (grip && (grip.turning || now - grip.downAt < 165))) wake();
    else {
      lastFrame = 0;
      if (!grip) extend(false);
    }
  }

  badge.addEventListener('pointerdown', event => {
    if (grip || event.button !== 0) return;
    entered = true;
    extend(true);
    const caught = Boolean(active);
    active = null;
    pose.roll = signedAngle(pose.roll);
    pose.yaw = signedAngle(pose.yaw);
    const rect = rig.getBoundingClientRect();
    const dx = (event.clientX - rect.left - baseX) / unit - pose.x;
    const dy = (event.clientY - rect.top - baseY) / unit - pose.y;
    const a = pose.roll * radians, b = pose.yaw * radians;
    const px = dx * Math.cos(a) + dy * Math.sin(a);
    const py = dy * Math.cos(a) - dx * Math.sin(a);
    const divisor = Math.cos(b) - px * Math.sin(b) / (perspective / unit);
    const u = clamp(Math.abs(divisor) < .002 ? 0 : px / (pose.scale * divisor), -116, 116);
    const v = clamp(py * (1 / pose.scale + u * Math.sin(b) / (perspective / unit)), -26, 298);
    const offset = project(u, v, pose.roll, pose.yaw, pose.scale);
    const now = performance.now();
    grip = { id: event.pointerId, caught, left: rect.left, top: rect.top, cx: event.clientX, cy: event.clientY,
      startX: event.clientX, startY: event.clientY, downAt: now, updatedAt: now, time: event.timeStamp,
      vx: 0, vy: 0, distance: 0, roll: pose.roll, yaw: pose.yaw,
      yawVelocity: 0, turning: false, verticalTorque: (Math.sign(px) || 1) * (.42 + .5 * Math.abs(u) / 116),
      scale: pose.scale, shine: pose.shine, u, v, residualX: dx - offset.x, residualY: dy - offset.y };
    badge.setPointerCapture(event.pointerId);
    badge.setAttribute('aria-grabbed', 'true');
    wake();
  });

  function track(event) {
    const dx = (event.clientX - grip.cx) / unit, dy = (event.clientY - grip.cy) / unit;
    if (!dx && !dy) return;
    const dt = clamp((event.timeStamp - grip.time) / 1000, .001, .24);
    const weight = 1 - Math.exp(-dt / .043);
    grip.vx += (clamp(dx / dt, -4500, 4500) - grip.vx) * weight;
    grip.vy += (clamp(dy / dt, -4500, 4500) - grip.vy) * weight;
    grip.cx = event.clientX;
    grip.cy = event.clientY;
    grip.time = event.timeStamp;
    grip.distance = Math.max(grip.distance, Math.hypot(grip.cx - grip.startX, grip.cy - grip.startY));
  }

  badge.addEventListener('pointermove', event => {
    if (grip?.id !== event.pointerId) return;
    for (const point of event.getCoalescedEvents?.() || []) track(point);
    track(event);
    wake();
  });

  // A short pull releases a damped pendulum. Its position and velocity at
  // release are the initial conditions, including for vertical or diagonal tugs.
  function damped(position, velocity, decay, omega, t) {
    return Math.exp(-decay * t) * (position * Math.cos(omega * t) +
      (velocity + decay * position) / omega * Math.sin(omega * t));
  }

  function swing(vx, vy, u, yawVelocity, face) {
    const from = { ...pose, roll: signedAngle(pose.roll) };
    const pullTorque = clamp(u / 115, -1, 1) * (Math.max(0, from.y) * .42 + vy * .09);
    const rollKick = clamp(-from.x * 1.45 - vx * .085 + pullTorque, -315, 315);
    play(2.65, t => {
      pose.x = damped(from.x, vx * .52, 3.5, 8.8, t);
      pose.y = damped(from.y, vy * .48, 4.4, 9.6, t);
      pose.roll = damped(from.roll, rollKick, 3.15, 8, t);
      pose.yaw = face + damped(from.yaw - face, yawVelocity, 3.7, 6.8, t);
      pose.scale = 1 + (from.scale - 1) * Math.exp(-t * 18);
      pose.shine = from.shine * Math.exp(-t * 4);
    }, { ...neutral, yaw: face });
  }

  function throwBadge(vx, vy, yawVelocity, face) {
    const from = { ...pose }, side = -Math.sign(from.x || vx || -1);
    const reach = clamp(Math.abs(from.x) / 307, .38, 1.35);
    const impulse = clamp(.55 * reach + .45 * Math.abs(vx) / 740, .44, 1.24);
    const arcHeight = clamp(.5 * reach + .5 * impulse - vy / 7000, .43, 1.25);
    const rate = clamp(.88 + .12 * impulse, .90, 1.03);
    play(3.24 / rate, elapsed => {
      const t = elapsed * rate, [x, y, roll] = motion.arc(t);
      const attach = 1 - smooth(t / .24);
      pose.x = side * reach * x + (from.x + side * reach * 307) * attach;
      pose.y = arcHeight * y + (from.y - arcHeight * 34) * attach;
      pose.roll = side * roll + from.roll * attach;
      pose.yaw = face + side * motion.twist(t)[0] + damped(from.yaw - face, yawVelocity, 4.2, 6, elapsed);
      pose.scale = 1 + (from.scale - 1) * Math.exp(-t * 18);
      pose.shine = from.shine * attach + .95 * smooth((t - 2.32) / .17) * (1 - smooth((t - 2.61) / .56));
    }, { ...neutral, yaw: face + side * 360 });
  }

  function turnOver() {
    if (grip) return;
    const start = { ...pose }, nextFace = Math.cos(start.yaw * radians) >= 0 ? 180 : 0;
    const end = { ...neutral, yaw: nextFace };
    if (reduceMotion.matches) { rest(end); return; }
    const delta = signedAngle(nextFace - start.yaw) || 0;
    play(1.05, t => {
      const progress = smooth(t / .9), decay = 1 - progress;
      Object.assign(pose, { x: start.x * decay, y: start.y * decay,
        roll: start.roll * decay + 4 * Math.sin(progress * Math.PI * 2),
        yaw: start.yaw + delta * progress, scale: 1 + (start.scale - 1) * decay, shine: 0 });
    }, end);
  }

  function release(event) {
    if (grip?.id !== event.pointerId) return;
    const cancelled = event.type !== 'pointerup';
    if (!cancelled) track(event);
    updateGrip(performance.now());
    const g = grip;
    grip = null;
    badge.removeAttribute('aria-grabbed');
    if (badge.hasPointerCapture(g.id)) badge.releasePointerCapture(g.id);
    if (!cancelled && !g.caught && g.distance < 5 && performance.now() - g.downAt < 380) { turnOver(); return; }
    const yawVelocity = cancelled ? 0 : clamp(g.yawVelocity, -600, 600);
    if (reduceMotion.matches) { rest(); return; }
    // Keep the return continuous across full turns, even when caught mid-spin.
    const projectedYaw = pose.yaw + clamp(yawVelocity * .065, -32, 32);
    const frontYaw = Math.round(projectedYaw / 360) * 360;
    const carry = cancelled ? 0 : Math.exp(-Math.max(0, event.timeStamp - g.time - 35) / 75);
    const vx = g.vx * carry, vy = g.vy * carry;
    const reach = Math.abs(pose.x), outward = vx * Math.sign(pose.x);
    const launch = !cancelled && (reach > 215 && outward > 190 || reach > 103 && outward > 620);
    if (launch) throwBadge(vx, vy, yawVelocity, frontYaw);
    else swing(vx, vy, g.u, yawVelocity, frontYaw);
  }

  for (const name of ['pointerup', 'pointercancel', 'lostpointercapture']) badge.addEventListener(name, release);
  badge.addEventListener('click', event => { if (event.detail === 0) turnOver(); });
  window.addEventListener('scroll', () => {
    if (!grip) return;
    const rect = rig.getBoundingClientRect();
    grip.left = rect.left; grip.top = rect.top; wake();
  }, { passive: true });
  reduceMotion.addEventListener('change', () => {
    if (reduceMotion.matches) {
      stopGleam();
      if (!grip) rest(active?.target || pose); else wake();
    } else if (visible && wasInView) {
      scheduleNextGleam(2000);
    }
  });

  const GLEAM_INTERVAL = 6500;
  let gleamTimer = 0;
  let gleamLoopTimer = 0;
  let wasInView = false;
  function stopGleam() {
    clearTimeout(gleamTimer);
    clearTimeout(gleamLoopTimer);
    gleamTimer = 0;
    gleamLoopTimer = 0;
    badge.classList.remove('is-gleaming');
  }
  function scheduleNextGleam(delay = GLEAM_INTERVAL) {
    clearTimeout(gleamLoopTimer);
    if (reduceMotion.matches || !visible || !wasInView || document.hidden) return;
    gleamLoopTimer = setTimeout(() => {
      if (!visible || !wasInView || document.hidden || reduceMotion.matches) return;
      if (grip || reverseVisible) {
        scheduleNextGleam(3500);
        return;
      }
      triggerGleam(0);
    }, delay);
  }
  function triggerGleam(delay = 180) {
    if (reduceMotion.matches || document.hidden) return;
    clearTimeout(gleamTimer);
    clearTimeout(gleamLoopTimer);
    badge.classList.remove('is-gleaming');
    gleamTimer = setTimeout(() => {
      if (!visible || document.hidden || reduceMotion.matches) return;
      void badge.offsetWidth;
      badge.classList.add('is-gleaming');
    }, delay);
  }
  badge.querySelector('.badge-sweep-beam')?.addEventListener('animationend', () => {
    badge.classList.remove('is-gleaming');
    scheduleNextGleam(GLEAM_INTERVAL);
  });

  rig.style.visibility = 'hidden';
  new ResizeObserver(measure).observe(rig);
  measure();
  function watchSection(ratio) {
    if (sectionObserver && Math.abs(ratio - revealRatio) < .001) return;
    sectionObserver?.disconnect();
    revealRatio = ratio;
    sectionObserver = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      if (!visible) {
        wasInView = false;
        stopGleam();
        lastFrame = 0;
        if (!extended && active) rest(active.target);
      } else if (!entered && entry.intersectionRatio >= revealRatio - .001) {
        wasInView = true;
        intro();
        triggerGleam(520);
      } else if (entered) {
        wake();
        if (!wasInView && entry.intersectionRatio >= revealRatio - .001) {
          wasInView = true;
          triggerGleam(180);
        }
      }
    }, { threshold: [0, ratio] });
    sectionObserver.observe(rig);
  }
  function cancelGrip() {
    if (!grip) return;
    const { id } = grip;
    grip = null;
    badge.removeAttribute('aria-grabbed');
    if (badge.hasPointerCapture(id)) badge.releasePointerCapture(id);
    rest();
  }
  window.addEventListener('blur', cancelGrip);
  document.addEventListener('visibilitychange', () => {
    lastFrame = 0;
    if (document.hidden) {
      cancelGrip();
      stopGleam();
    } else {
      wake();
      if (visible && wasInView) scheduleNextGleam(3000);
    }
  });
})();
