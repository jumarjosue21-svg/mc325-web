> **Resumen.** Se resuelven seis problemas completos de vigas de sección variable: (1) una viga simplemente apoyada con carga triangular resuelta mediante integración numérica (con su tabla completa de 40 tramos y diagramas), y (2) cinco problemas resueltos en forma analítica cerrada mediante cambio de variable adimensional (Problemas 35 a 39), abarcando voladizos y vigas simplemente apoyadas simétricas de sección circular troncocónica y rectangular de peralte variable.

## 1. Ejemplo: viga simplemente apoyada con carga triangular (integración numérica)

Calcular la deflexión máxima de la viga de sección variablemente continua mostrada en la Fig. 1, que está sometida a la acción de una carga que varía linealmente desde $q_1$ hasta $q_2$. Considere los siguientes valores: $q_1=0$, $q_2=20$ kN/m, $h_1=0{,}20$ m, $h_2=0{,}5$ m, $L=5$ m, $E=200$ GPa.

<svg viewBox="0 0 680 390" style="max-width:680px;width:100%;height:auto;background:#ffffff;border-radius:8px;display:block;margin:16px auto;font-family:sans-serif;">
  <defs>
    <marker id="arrB" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#1d4ed8"/>
    </marker>
    <marker id="arrK" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#111827"/>
    </marker>
  </defs>
  <text x="40" y="26" font-size="14" font-weight="bold" fill="#111827">(a) Viga 3D y carga distribuida triangular</text>
  <polygon points="120,105 560,105 560,175 120,135" fill="#f3f4f6" stroke="#9ca3af" stroke-width="1"/>
  <polygon points="80,125 520,125 560,105 120,105" fill="#e5e7eb" stroke="#111827" stroke-width="1.6"/>
  <polygon points="520,125 560,105 560,175 520,195" fill="#d1d5db" stroke="#111827" stroke-width="1.6"/>
  <polygon points="80,125 520,125 520,195 80,155" fill="#f9fafb" stroke="#111827" stroke-width="1.6"/>
  <polygon points="100,115 540,115 540,42" fill="#dbeafe" fill-opacity="0.7" stroke="#1d4ed8" stroke-width="1.6"/>
  <line x1="173" y1="103" x2="173" y2="113" stroke="#1d4ed8" stroke-width="1.5" marker-end="url(#arrB)"/>
  <line x1="246" y1="91" x2="246" y2="113" stroke="#1d4ed8" stroke-width="1.5" marker-end="url(#arrB)"/>
  <line x1="320" y1="78" x2="320" y2="113" stroke="#1d4ed8" stroke-width="1.5" marker-end="url(#arrB)"/>
  <line x1="393" y1="66" x2="393" y2="113" stroke="#1d4ed8" stroke-width="1.5" marker-end="url(#arrB)"/>
  <line x1="466" y1="54" x2="466" y2="113" stroke="#1d4ed8" stroke-width="1.5" marker-end="url(#arrB)"/>
  <line x1="540" y1="42" x2="540" y2="113" stroke="#1d4ed8" stroke-width="1.5" marker-end="url(#arrB)"/>
  <text x="52" y="112" font-size="13" fill="#1d4ed8">q₁ = 0</text>
  <text x="548" y="46" font-size="13" font-weight="bold" fill="#1d4ed8">q₂</text>
  <polygon points="80,155 66,180 94,180" fill="#d1d5db" stroke="#111827" stroke-width="1.5"/>
  <polygon points="520,195 506,220 534,220" fill="#d1d5db" stroke="#111827" stroke-width="1.5"/>
  <line x1="502" y1="225" x2="538" y2="225" stroke="#111827" stroke-width="1.8"/>
  <line x1="50" y1="125" x2="50" y2="155" stroke="#111827" stroke-width="1.2" marker-start="url(#arrK)" marker-end="url(#arrK)"/>
  <text x="28" y="144" font-size="13" fill="#111827">h₁</text>
  <line x1="580" y1="105" x2="580" y2="175" stroke="#111827" stroke-width="1.2" marker-start="url(#arrK)" marker-end="url(#arrK)"/>
  <text x="588" y="144" font-size="13" fill="#111827">h₂</text>
  <line x1="80" y1="242" x2="520" y2="242" stroke="#111827" stroke-width="1.2" marker-start="url(#arrK)" marker-end="url(#arrK)"/>
  <text x="295" y="258" font-size="13" fill="#111827">L</text>
  <text x="40" y="286" font-size="14" font-weight="bold" fill="#111827">(b) Discretización en n = 40 tramos de longitud Δx</text>
  <polygon points="80,310 520,310 520,365 80,335" fill="#f3f4f6" stroke="#111827" stroke-width="1.5"/>
  <line x1="135" y1="310" x2="135" y2="339" stroke="#6b7280" stroke-dasharray="4,3"/>
  <line x1="190" y1="310" x2="190" y2="342" stroke="#6b7280" stroke-dasharray="4,3"/>
  <line x1="245" y1="310" x2="245" y2="346" stroke="#6b7280" stroke-dasharray="4,3"/>
  <line x1="300" y1="310" x2="300" y2="350" stroke="#6b7280" stroke-dasharray="4,3"/>
  <line x1="355" y1="310" x2="355" y2="354" stroke="#6b7280" stroke-dasharray="4,3"/>
  <line x1="410" y1="310" x2="410" y2="357" stroke="#6b7280" stroke-dasharray="4,3"/>
  <line x1="465" y1="310" x2="465" y2="361" stroke="#6b7280" stroke-dasharray="4,3"/>
  <line x1="80" y1="298" x2="135" y2="298" stroke="#111827" stroke-width="1.1" marker-start="url(#arrK)" marker-end="url(#arrK)"/>
  <text x="98" y="293" font-size="12" fill="#111827">Δx</text>
  <text x="240" y="295" font-size="12" fill="#374151">Δx   Δx   ⋯   Δx  (40 tramos)</text>
</svg>

Figura 1: Viga del ejemplo: (a) vista tridimensional con la carga triangular; (b) discretización en tramos de longitud $\Delta x$.

**Solución.** La viga se divide en 40 tramos de $\Delta x=0{,}125$ m y se aplican las ecuaciones de integración numérica por trapecios y la corrección del giro inicial, con $q(x)=4x$ kN/m, $h(x)=0{,}20+0{,}06\,x$ m e $I(x)=bh^3/12$. La tabla completa de resultados se presenta en la Tabla 2 al final de esta sección. Los diagramas de carga, cortante, momento flector, momento reducido, giro y deflexión se muestran en las Figs. 2, 3 y 4.

**Resultados obtenidos.** De la tabla: $V_0=16{,}6719$ kN; momento máximo $M=32{,}0742$ kN·m en $x=2{,}875$ m (donde $V$ cambia de signo); giro en el apoyo izquierdo $\theta(0)=-4{,}058\mathrm{E}{-07}$; giro en el apoyo derecho $\theta(L)=+2{,}697\mathrm{E}{-07}$; deflexión máxima $|w|=5{,}045\mathrm{E}{-07}$ en $x=2{,}25$ m, donde el giro se anula (interpolando, $x\approx2{,}21$ m).

> **Comentario sobre unidades.** $M/EI=5{,}593\mathrm{E}{-08}$ en $x=0{,}125$ m solo se obtiene con $M$ en kN·m y $EI$ en N·m² ($E=200\mathrm{E}9$ Pa): las columnas $M/EI$, $\theta'$, $w'$, $\theta$ y $w$ de la tabla están en unidades mixtas y deben multiplicarse por $10^3$ para expresarse en rad y m. Con unidades coherentes, la deflexión máxima es $5{,}045\mathrm{E}{-04}$ m $=0{,}505$ mm (Tabla 1). El ancho $b=0{,}25$ m no figura en el enunciado; se dedujo de $I(0)=1{,}667\times10^{-4}$ m⁴ de la tabla.

<svg viewBox="0 0 680 230" style="max-width:680px;width:100%;height:auto;background:#ffffff;border-radius:8px;display:block;margin:16px auto;font-family:sans-serif;">
  <text x="90" y="22" font-size="13" font-weight="bold" fill="#1d4ed8">Carga q(x) [kN/m]</text>
  <polygon points="60,180 280,180 280,45" fill="#dbeafe"/>
  <polyline points="60,180 280,45" fill="none" stroke="#1d4ed8" stroke-width="2.2"/>
  <line x1="60" y1="180" x2="305" y2="180" stroke="#111827" stroke-width="1.3"/>
  <line x1="60" y1="180" x2="60" y2="30" stroke="#111827" stroke-width="1.3"/>
  <text x="55" y="196" font-size="11" fill="#374151">0</text>
  <text x="167" y="196" font-size="11" fill="#374151">2,5</text>
  <text x="275" y="196" font-size="11" fill="#374151">5 m</text>
  <text x="36" y="50" font-size="11" fill="#374151">20</text>
  <text x="415" y="22" font-size="13" font-weight="bold" fill="#1d4ed8">Cortante V(x) [kN]</text>
  <line x1="390" y1="100" x2="640" y2="100" stroke="#6b7280" stroke-width="1.2"/>
  <line x1="390" y1="195" x2="390" y2="30" stroke="#111827" stroke-width="1.3"/>
  <path d="M 390,55 Q 505,68 620,188" fill="none" stroke="#1d4ed8" stroke-width="2.2"/>
  <circle cx="517" cy="100" r="3.5" fill="#dc2626"/>
  <text x="480" y="122" font-size="11" fill="#dc2626">V=0 en x=2,88 m</text>
  <text x="355" y="58" font-size="11" fill="#374151">+16,7</text>
  <text x="355" y="192" font-size="11" fill="#374151">-33,3</text>
</svg>

Figura 2: Diagrama de cargas y diagrama de fuerzas cortantes.

**Tabla 1:** Resultados del ejemplo

| Magnitud | Valor de la tabla | Con unidades coherentes | Unidad |
|---|---|---|---|
| $V_0$ | 16,6719 | 16,6719 | kN |
| $M_{max}$ | 32,0742 | 32,0742 | kN·m |
| $\theta(0)$ | −4,058E−07 | −4,058E−04 | rad |
| $\theta(L)$ | +2,697E−07 | +2,697E−04 | rad |
| $\lvert w\rvert_{max}$ ($n=40$) | 5,045E−07 | 5,045E−04 (0,505 mm) | m |

<svg viewBox="0 0 680 230" style="max-width:680px;width:100%;height:auto;background:#ffffff;border-radius:8px;display:block;margin:16px auto;font-family:sans-serif;">
  <text x="85" y="22" font-size="13" font-weight="bold" fill="#1d4ed8">Momento flector M(x) [kN·m]</text>
  <line x1="60" y1="185" x2="305" y2="185" stroke="#111827" stroke-width="1.3"/>
  <line x1="60" y1="185" x2="60" y2="30" stroke="#111827" stroke-width="1.3"/>
  <path d="M 60,185 Q 195,12 280,185" fill="none" stroke="#1d4ed8" stroke-width="2.2"/>
  <circle cx="186" cy="52" r="3.5" fill="#dc2626"/>
  <text x="150" y="42" font-size="11" fill="#dc2626">M_max = 32,07</text>
  <text x="55" y="201" font-size="11" fill="#374151">0</text>
  <text x="275" y="201" font-size="11" fill="#374151">5 m</text>
  <text x="415" y="22" font-size="13" font-weight="bold" fill="#1d4ed8">Momento reducido M/EI (×10⁻⁷)</text>
  <line x1="390" y1="185" x2="640" y2="185" stroke="#111827" stroke-width="1.3"/>
  <line x1="390" y1="185" x2="390" y2="30" stroke="#111827" stroke-width="1.3"/>
  <path d="M 390,185 C 415,40 475,45 620,185" fill="none" stroke="#1d4ed8" stroke-width="2.2"/>
  <circle cx="453" cy="58" r="3.5" fill="#dc2626"/>
  <text x="458" y="54" font-size="11" fill="#dc2626">máx en x=1,38 m</text>
  <text x="385" y="201" font-size="11" fill="#374151">0</text>
  <text x="615" y="201" font-size="11" fill="#374151">5 m</text>
</svg>

Figura 3: Diagrama de momentos flectores y de momentos reducidos (unidades de la tabla).

<svg viewBox="0 0 680 230" style="max-width:680px;width:100%;height:auto;background:#ffffff;border-radius:8px;display:block;margin:16px auto;font-family:sans-serif;">
  <text x="115" y="22" font-size="13" font-weight="bold" fill="#1d4ed8">Giro θ(x) (×10⁻⁷)</text>
  <line x1="60" y1="115" x2="305" y2="115" stroke="#6b7280" stroke-width="1.2"/>
  <line x1="60" y1="195" x2="60" y2="30" stroke="#111827" stroke-width="1.3"/>
  <path d="M 60,182 C 125,165 180,75 280,68" fill="none" stroke="#1d4ed8" stroke-width="2.2"/>
  <circle cx="157" cy="115" r="3.5" fill="#dc2626"/>
  <text x="164" y="132" font-size="11" fill="#dc2626">θ=0 en x=2,21 m</text>
  <text x="30" y="185" font-size="11" fill="#374151">-4,06</text>
  <text x="32" y="72" font-size="11" fill="#374151">+2,70</text>
  <text x="435" y="22" font-size="13" font-weight="bold" fill="#1d4ed8">Deflexión w(x) (×10⁻⁷)</text>
  <line x1="390" y1="55" x2="640" y2="55" stroke="#6b7280" stroke-width="1.2"/>
  <line x1="390" y1="195" x2="390" y2="30" stroke="#111827" stroke-width="1.3"/>
  <path d="M 390,55 Q 492,235 620,55" fill="none" stroke="#1d4ed8" stroke-width="2.2"/>
  <circle cx="493" cy="152" r="3.5" fill="#dc2626"/>
  <text x="445" y="172" font-size="11" fill="#dc2626">|w|_max = 5,045E-07</text>
</svg>

Figura 4: Diagrama de giros y de deflexiones (unidades de la tabla).

**Verificación manual de una fila ($x = 0{,}125\text{ m}$)**

Para comprobar el algoritmo con $\Delta x=0{,}125$ m, $q_1=0{,}5$ kN/m y $V_0=16{,}6719$ kN:

$$V_1=16{,}6719-0{,}5\,(0{,}5+0)(0{,}125)=16{,}6406\ \text{kN}$$

$$M_1=0+0{,}5\,(16{,}6406+16{,}6719)(0{,}125)=2{,}0820\ \text{kN·m}$$

Luego la altura y la inercia en $x_1$:

$$h(x_1)=0{,}20+0{,}06\,(0{,}125)=0{,}2075\ \text{m};\qquad I(x_1)=\frac{0{,}25\,(0{,}2075)^3}{12}=1{,}861\times10^{-4}\ \text{m}^4$$

El momento reducido, con $EI=200\times10^9\times1{,}861\times10^{-4}=3{,}722\times10^{7}$ N·m² (en las unidades de la tabla, con $M$ en kN·m):

$$\left(\frac{M}{EI}\right)_1=\frac{2{,}0820}{3{,}722\times10^{7}}=5{,}593\times10^{-8}$$

Como en el punto 0 el momento es nulo, $(M/EI)_0=0$ y los valores provisionales de giro y deflexión, con $\theta'_0=w'_0=0$, son:

$$\theta'_1=0+0{,}5\,(5{,}593\times10^{-8}+0)(0{,}125)=3{,}496\times10^{-9}$$

$$w'_1=0+0{,}5\,(3{,}496\times10^{-9}+0)(0{,}125)=2{,}185\times10^{-10}$$

Para el giro inicial se necesita la deflexión provisional en el apoyo derecho, $w'(L)=2{,}029\times10^{-6}$ (última fila de la Tabla 2), de modo que $b=w'(L)/L=2{,}029\times10^{-6}/5=4{,}058\times10^{-7}$ y $\theta_0=-b$. Los valores corregidos son:

$$\theta_1=\theta'_1-b=3{,}496\times10^{-9}-4{,}058\times10^{-7}=-4{,}023\times10^{-7}$$

$$w_1=w'_1-b\,x_1=2{,}185\times10^{-10}-4{,}058\times10^{-7}(0{,}125)=-5{,}050\times10^{-8}$$

> **Comentario físico.** El máximo de $M/EI$ ($\approx2{,}255\mathrm{E}{-07}$ en $x\approx1{,}375$ m) no coincide con el máximo de $M$ ($32{,}0742$ kN·m en $x=2{,}875$ m): en la mitad izquierda la sección es más delgada y la curvatura crece. Por otra parte, el valor de $V_0$ de la tabla (16,6719 kN) difiere apenas 0,03 % del analítico $q_2L/6=16{,}6667$ kN por la discretización en 40 tramos.

**Tabla 2:** Tabla completa del ejemplo ($n=40$ tramos de $\Delta x=0{,}125$ m)

<div style="overflow-x: auto;">
<table style="font-size: 0.78em; white-space: nowrap;">
  <thead>
    <tr><th>x/L</th><th>x</th><th>q</th><th>V</th><th>M</th><th>h</th><th>I</th><th>M/EI</th><th>θ′</th><th>w′</th><th>θ</th><th>w</th></tr>
  </thead>
  <tbody>
    <tr><td>0,000</td><td>0,000</td><td>0,000</td><td>16,6719</td><td>0,0000</td><td>0,2000</td><td>0,000167</td><td>0,000E+00</td><td>0,000E+00</td><td>0,000E+00</td><td>&minus;4,058E&minus;07</td><td>0,000E+00</td></tr>
    <tr><td>0,025</td><td>0,125</td><td>0,500</td><td>16,6406</td><td>2,0820</td><td>0,2075</td><td>0,000186</td><td>5,593E&minus;08</td><td>3,496E&minus;09</td><td>2,185E&minus;10</td><td>&minus;4,023E&minus;07</td><td>&minus;5,050E&minus;08</td></tr>
    <tr><td>0,050</td><td>0,250</td><td>1,000</td><td>16,5469</td><td>4,1562</td><td>0,2150</td><td>0,000207</td><td>1,004E&minus;07</td><td>1,326E&minus;08</td><td>1,266E&minus;09</td><td>&minus;3,925E&minus;07</td><td>&minus;1,002E&minus;07</td></tr>
    <tr><td>0,075</td><td>0,375</td><td>1,500</td><td>16,3906</td><td>6,2148</td><td>0,2225</td><td>0,000229</td><td>1,354E&minus;07</td><td>2,800E&minus;08</td><td>3,845E&minus;09</td><td>&minus;3,778E&minus;07</td><td>&minus;1,483E&minus;07</td></tr>
    <tr><td>0,100</td><td>0,500</td><td>2,000</td><td>16,1719</td><td>8,2500</td><td>0,2300</td><td>0,000253</td><td>1,627E&minus;07</td><td>4,663E&minus;08</td><td>8,510E&minus;09</td><td>&minus;3,591E&minus;07</td><td>&minus;1,944E&minus;07</td></tr>
    <tr><td>0,125</td><td>0,625</td><td>2,500</td><td>15,8906</td><td>10,2539</td><td>0,2375</td><td>0,000279</td><td>1,837E&minus;07</td><td>6,829E&minus;08</td><td>1,569E&minus;08</td><td>&minus;3,375E&minus;07</td><td>&minus;2,379E&minus;07</td></tr>
    <tr><td>0,150</td><td>0,750</td><td>3,000</td><td>15,5469</td><td>12,2188</td><td>0,2450</td><td>0,000306</td><td>1,994E&minus;07</td><td>9,223E&minus;08</td><td>2,572E&minus;08</td><td>&minus;3,135E&minus;07</td><td>&minus;2,786E&minus;07</td></tr>
    <tr><td>0,175</td><td>0,875</td><td>3,500</td><td>15,1406</td><td>14,1367</td><td>0,2525</td><td>0,000335</td><td>2,108E&minus;07</td><td>1,179E&minus;07</td><td>3,886E&minus;08</td><td>&minus;2,879E&minus;07</td><td>&minus;3,162E&minus;07</td></tr>
    <tr><td>0,200</td><td>1,000</td><td>4,000</td><td>14,6719</td><td>16,0000</td><td>0,2600</td><td>0,000366</td><td>2,185E&minus;07</td><td>1,447E&minus;07</td><td>5,527E&minus;08</td><td>&minus;2,611E&minus;07</td><td>&minus;3,505E&minus;07</td></tr>
    <tr><td>0,225</td><td>1,125</td><td>4,500</td><td>14,1406</td><td>17,8008</td><td>0,2675</td><td>0,000399</td><td>2,232E&minus;07</td><td>1,723E&minus;07</td><td>7,508E&minus;08</td><td>&minus;2,335E&minus;07</td><td>&minus;3,814E&minus;07</td></tr>
    <tr><td>0,250</td><td>1,250</td><td>5,000</td><td>13,5469</td><td>19,5312</td><td>0,2750</td><td>0,000433</td><td>2,254E&minus;07</td><td>2,003E&minus;07</td><td>9,837E&minus;08</td><td>&minus;2,054E&minus;07</td><td>&minus;4,088E&minus;07</td></tr>
    <tr><td>0,275</td><td>1,375</td><td>5,500</td><td>12,8906</td><td>21,1836</td><td>0,2825</td><td>0,000470</td><td>2,255E&minus;07</td><td>2,285E&minus;07</td><td>1,252E&minus;07</td><td>&minus;1,773E&minus;07</td><td>&minus;4,328E&minus;07</td></tr>
    <tr><td>0,300</td><td>1,500</td><td>6,000</td><td>12,1719</td><td>22,7500</td><td>0,2900</td><td>0,000508</td><td>2,239E&minus;07</td><td>2,566E&minus;07</td><td>1,555E&minus;07</td><td>&minus;1,492E&minus;07</td><td>&minus;4,532E&minus;07</td></tr>
    <tr><td>0,325</td><td>1,625</td><td>6,500</td><td>11,3906</td><td>24,2227</td><td>0,2975</td><td>0,000549</td><td>2,208E&minus;07</td><td>2,844E&minus;07</td><td>1,893E&minus;07</td><td>&minus;1,214E&minus;07</td><td>&minus;4,701E&minus;07</td></tr>
    <tr><td>0,350</td><td>1,750</td><td>7,000</td><td>10,5469</td><td>25,5938</td><td>0,3050</td><td>0,000591</td><td>2,165E&minus;07</td><td>3,117E&minus;07</td><td>2,266E&minus;07</td><td>&minus;9,404E&minus;08</td><td>&minus;4,835E&minus;07</td></tr>
    <tr><td>0,375</td><td>1,875</td><td>7,500</td><td>9,6406</td><td>26,8555</td><td>0,3125</td><td>0,000636</td><td>2,112E&minus;07</td><td>3,385E&minus;07</td><td>2,672E&minus;07</td><td>&minus;6,731E&minus;08</td><td>&minus;4,936E&minus;07</td></tr>
    <tr><td>0,400</td><td>2,000</td><td>8,000</td><td>8,6719</td><td>28,0000</td><td>0,3200</td><td>0,000683</td><td>2,051E&minus;07</td><td>3,645E&minus;07</td><td>3,111E&minus;07</td><td>&minus;4,130E&minus;08</td><td>&minus;5,004E&minus;07</td></tr>
    <tr><td>0,425</td><td>2,125</td><td>8,500</td><td>7,6406</td><td>29,0195</td><td>0,3275</td><td>0,000732</td><td>1,983E&minus;07</td><td>3,897E&minus;07</td><td>3,583E&minus;07</td><td>&minus;1,609E&minus;08</td><td>&minus;5,040E&minus;07</td></tr>
    <tr><td>0,450</td><td>2,250</td><td>9,000</td><td>6,5469</td><td>29,9062</td><td>0,3350</td><td>0,000783</td><td>1,909E&minus;07</td><td>4,140E&minus;07</td><td>4,085E&minus;07</td><td>8,238E&minus;09</td><td>&minus;5,045E&minus;07</td></tr>
    <tr><td>0,475</td><td>2,375</td><td>9,500</td><td>5,3906</td><td>30,6523</td><td>0,3425</td><td>0,000837</td><td>1,831E&minus;07</td><td>4,374E&minus;07</td><td>4,617E&minus;07</td><td>3,161E&minus;08</td><td>&minus;5,020E&minus;07</td></tr>
    <tr><td>0,500</td><td>2,500</td><td>10,000</td><td>4,1719</td><td>31,2500</td><td>0,3500</td><td>0,000893</td><td>1,749E&minus;07</td><td>4,598E&minus;07</td><td>5,178E&minus;07</td><td>5,399E&minus;08</td><td>&minus;4,966E&minus;07</td></tr>
    <tr><td>0,525</td><td>2,625</td><td>10,500</td><td>2,8906</td><td>31,6914</td><td>0,3575</td><td>0,000952</td><td>1,665E&minus;07</td><td>4,811E&minus;07</td><td>5,766E&minus;07</td><td>7,533E&minus;08</td><td>&minus;4,886E&minus;07</td></tr>
    <tr><td>0,550</td><td>2,750</td><td>11,000</td><td>1,5469</td><td>31,9688</td><td>0,3650</td><td>0,001013</td><td>1,578E&minus;07</td><td>5,014E&minus;07</td><td>6,380E&minus;07</td><td>9,559E&minus;08</td><td>&minus;4,779E&minus;07</td></tr>
    <tr><td>0,575</td><td>2,875</td><td>11,500</td><td>0,1406</td><td>32,0742</td><td>0,3725</td><td>0,001077</td><td>1,489E&minus;07</td><td>5,205E&minus;07</td><td>7,019E&minus;07</td><td>1,148E&minus;07</td><td>&minus;4,647E&minus;07</td></tr>
    <tr><td>0,600</td><td>3,000</td><td>12,000</td><td>&minus;1,3281</td><td>32,0000</td><td>0,3800</td><td>0,001143</td><td>1,400E&minus;07</td><td>5,386E&minus;07</td><td>7,680E&minus;07</td><td>1,328E&minus;07</td><td>&minus;4,493E&minus;07</td></tr>
    <tr><td>0,625</td><td>3,125</td><td>12,500</td><td>&minus;2,8594</td><td>31,7383</td><td>0,3875</td><td>0,001212</td><td>1,309E&minus;07</td><td>5,555E&minus;07</td><td>8,364E&minus;07</td><td>1,497E&minus;07</td><td>&minus;4,316E&minus;07</td></tr>
    <tr><td>0,650</td><td>3,250</td><td>13,000</td><td>&minus;4,4531</td><td>31,2812</td><td>0,3950</td><td>0,001284</td><td>1,218E&minus;07</td><td>5,713E&minus;07</td><td>9,069E&minus;07</td><td>1,655E&minus;07</td><td>&minus;4,119E&minus;07</td></tr>
    <tr><td>0,675</td><td>3,375</td><td>13,500</td><td>&minus;6,1094</td><td>30,6211</td><td>0,4025</td><td>0,001358</td><td>1,127E&minus;07</td><td>5,860E&minus;07</td><td>9,792E&minus;07</td><td>1,802E&minus;07</td><td>&minus;3,903E&minus;07</td></tr>
    <tr><td>0,700</td><td>3,500</td><td>14,000</td><td>&minus;7,8281</td><td>29,7500</td><td>0,4100</td><td>0,001436</td><td>1,036E&minus;07</td><td>5,995E&minus;07</td><td>1,053E&minus;06</td><td>1,937E&minus;07</td><td>&minus;3,669E&minus;07</td></tr>
    <tr><td>0,725</td><td>3,625</td><td>14,500</td><td>&minus;9,6094</td><td>28,6602</td><td>0,4175</td><td>0,001516</td><td>9,452E&minus;08</td><td>6,119E&minus;07</td><td>1,129E&minus;06</td><td>2,061E&minus;07</td><td>&minus;3,419E&minus;07</td></tr>
    <tr><td>0,750</td><td>3,750</td><td>15,000</td><td>&minus;11,4531</td><td>27,3438</td><td>0,4250</td><td>0,001599</td><td>8,549E&minus;08</td><td>6,231E&minus;07</td><td>1,206E&minus;06</td><td>2,174E&minus;07</td><td>&minus;3,155E&minus;07</td></tr>
    <tr><td>0,775</td><td>3,875</td><td>15,500</td><td>&minus;13,3594</td><td>25,7930</td><td>0,4325</td><td>0,001685</td><td>7,652E&minus;08</td><td>6,332E&minus;07</td><td>1,285E&minus;06</td><td>2,275E&minus;07</td><td>&minus;2,877E&minus;07</td></tr>
    <tr><td>0,800</td><td>4,000</td><td>16,000</td><td>&minus;15,3281</td><td>24,0000</td><td>0,4400</td><td>0,001775</td><td>6,762E&minus;08</td><td>6,423E&minus;07</td><td>1,364E&minus;06</td><td>2,365E&minus;07</td><td>&minus;2,587E&minus;07</td></tr>
    <tr><td>0,825</td><td>4,125</td><td>16,500</td><td>&minus;17,3594</td><td>21,9570</td><td>0,4475</td><td>0,001867</td><td>5,880E&minus;08</td><td>6,502E&minus;07</td><td>1,445E&minus;06</td><td>2,444E&minus;07</td><td>&minus;2,286E&minus;07</td></tr>
    <tr><td>0,850</td><td>4,250</td><td>17,000</td><td>&minus;19,4531</td><td>19,6562</td><td>0,4550</td><td>0,001962</td><td>5,008E&minus;08</td><td>6,570E&minus;07</td><td>1,527E&minus;06</td><td>2,512E&minus;07</td><td>&minus;1,976E&minus;07</td></tr>
    <tr><td>0,875</td><td>4,375</td><td>17,500</td><td>&minus;21,6094</td><td>17,0898</td><td>0,4625</td><td>0,002061</td><td>4,146E&minus;08</td><td>6,627E&minus;07</td><td>1,609E&minus;06</td><td>2,569E&minus;07</td><td>&minus;1,659E&minus;07</td></tr>
    <tr><td>0,900</td><td>4,500</td><td>18,000</td><td>&minus;23,8281</td><td>14,2500</td><td>0,4700</td><td>0,002163</td><td>3,294E&minus;08</td><td>6,673E&minus;07</td><td>1,692E&minus;06</td><td>2,616E&minus;07</td><td>&minus;1,335E&minus;07</td></tr>
    <tr><td>0,925</td><td>4,625</td><td>18,500</td><td>&minus;26,1094</td><td>11,1289</td><td>0,4775</td><td>0,002268</td><td>2,453E&minus;08</td><td>6,709E&minus;07</td><td>1,776E&minus;06</td><td>2,652E&minus;07</td><td>&minus;1,005E&minus;07</td></tr>
    <tr><td>0,950</td><td>4,750</td><td>19,000</td><td>&minus;28,4531</td><td>7,7188</td><td>0,4850</td><td>0,002377</td><td>1,624E&minus;08</td><td>6,735E&minus;07</td><td>1,860E&minus;06</td><td>2,677E&minus;07</td><td>&minus;6,724E&minus;08</td></tr>
    <tr><td>0,975</td><td>4,875</td><td>19,500</td><td>&minus;30,8594</td><td>4,0117</td><td>0,4925</td><td>0,002489</td><td>8,060E&minus;09</td><td>6,750E&minus;07</td><td>1,944E&minus;06</td><td>2,692E&minus;07</td><td>&minus;3,368E&minus;08</td></tr>
    <tr><td>1,000</td><td>5,000</td><td>20,000</td><td>&minus;33,3281</td><td>0,0000</td><td>0,5000</td><td>0,002604</td><td>0,000E+00</td><td>6,755E&minus;07</td><td>2,029E&minus;06</td><td>2,697E&minus;07</td><td>&approx; 0</td></tr>
  </tbody>
</table>
</div>

## 2. Marco de cálculo analítico (Problemas 35 a 39)

En los cinco problemas que siguen se resuelven vigas de sección variable en forma cerrada: tres voladizos (Problemas 35, 36 y 37) y dos vigas simplemente apoyadas simétricas (Problemas 38 y 39). En todos se pide:

1. determinar en qué secciones transversales se desarrollan los esfuerzos normales máximos;
2. establecer cuántas veces son mayores $\sigma_{max}$, $|f|_{max}$ y $|\theta|_{max}$ que en vigas similares de sección transversal constante (la máxima);
3. calcular la máxima deflexión de la viga y el giro máximo.

**Notación y ecuaciones base**

El eje $x$ se mide desde el empotramiento (Problemas 35–37) o desde el apoyo izquierdo (Problemas 38–39); $L$ es la longitud de la viga y $\alpha = u = x/L$ ($0 \le \alpha \le 1$) es la coordenada adimensional. Por equilibrio del tramo cortado (método de las secciones) y teoría de flexión:

$$V_x=\sum F_y,\qquad M_x=\sum M. \tag{30}$$

$$\sigma_x=\frac{M_x\,c}{I_x}. \tag{31}$$

Para los voladizos (giro nulo en $x=0$ y brazo $L-x$ hasta el extremo libre):

$$\theta=\int_0^L\frac{M}{EI}\,dx. \tag{32}$$

$$\delta=\int_0^L(L-x)\frac{M}{EI}\,dx. \tag{33}$$

Para vigas simplemente apoyadas simétricas respecto a $x=L/2$ (tangente horizontal en el centro del claro y brazo $x$ desde el apoyo izquierdo):

$$\theta_{max}=\int_0^{L/2}\frac{M}{EI}\,dx,\qquad \delta_{max}=\int_0^{L/2}x\,\frac{M}{EI}\,dx. \tag{34}$$

**Tabla 3:** Formulario rápido de vigas prismáticas de referencia ($EI_{ref} = \text{cte.}$)

| Tipo de viga y carga | Momento máximo $M_{ref}$ | Giro máximo $\theta_{ref}$ | Deflexión máxima $\delta_{ref}$ |
|---|---|---|---|
| **Voladizo** con carga puntual $P$ en extremo | $PL$ | $\dfrac{PL^2}{2\,EI_{ref}}$ | $\dfrac{PL^3}{3\,EI_{ref}}$ |
| **Voladizo** con carga uniforme $q$ | $\dfrac{qL^2}{2}$ | $\dfrac{qL^3}{6\,EI_{ref}}$ | $\dfrac{qL^4}{8\,EI_{ref}}$ |
| **Voladizo** con carga triangular ($0$ en empotramiento, $q$ en extremo) | $\dfrac{qL^2}{3}$ | $\dfrac{qL^3}{8\,EI_{ref}}$ | $\dfrac{11\,qL^4}{120\,EI_{ref}}$ |
| **Simplemente apoyada** con carga uniforme $q$ | $\dfrac{qL^2}{8}$ | $\dfrac{qL^3}{24\,EI_{ref}}$ | $\dfrac{5\,qL^4}{384\,EI_{ref}}$ |
| **Simplemente apoyada** con carga puntual $P$ central | $\dfrac{PL}{4}$ | $\dfrac{PL^2}{16\,EI_{ref}}$ | $\dfrac{PL^3}{48\,EI_{ref}}$ |

## 3. Problema 35: voladizo troncocónico con carga puntual

**Enunciado.** Determine en cuáles secciones transversales de las vigas se desarrollarán los esfuerzos normales máximos, y cuántas veces $\sigma_{max}$, $|f|_{max}$ y $|\theta|_{max}$ son mayores que en vigas similares de sección transversal constante (máxima). Además, calcule la máxima deflexión de la viga y el giro en el extremo libre.

**Datos.** Voladizo de sección circular, con diámetro $3d$ en $x=0$ y $d$ en $x=L$, que varía de forma lineal. Carga concentrada $P$ en el extremo libre. El módulo $E$ es constante.

<svg viewBox="0 0 640 265" style="max-width:640px;width:100%;height:auto;background:#ffffff;border-radius:8px;display:block;margin:16px auto;font-family:sans-serif;">
  <defs>
    <marker id="arrR35" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#dc2626"/>
    </marker>
    <marker id="arrK35" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#111827"/>
    </marker>
  </defs>
  <polygon points="85,35 115,50 115,215 85,200" fill="#d1d5db" stroke="#111827" stroke-width="1.6"/>
  <path d="M 100,65 L 510,108 A 14 22 0 0 1 510,152 L 100,195 Z" fill="#f3f4f6" stroke="#111827" stroke-width="1.6"/>
  <ellipse cx="100" cy="130" rx="22" ry="65" fill="#e5e7eb" stroke="#111827" stroke-width="1.6"/>
  <ellipse cx="510" cy="130" rx="14" ry="22" fill="#d1d5db" stroke="#111827" stroke-width="1.6"/>
  <line x1="70" y1="130" x2="545" y2="130" stroke="#6b7280" stroke-dasharray="6,3,2,3"/>
  <line x1="510" y1="45" x2="510" y2="105" stroke="#dc2626" stroke-width="2.4" marker-end="url(#arrR35)"/>
  <text x="505" y="38" font-size="14" font-weight="bold" fill="#dc2626">P</text>
  <line x1="52" y1="65" x2="52" y2="195" stroke="#111827" stroke-width="1.2" marker-start="url(#arrK35)" marker-end="url(#arrK35)"/>
  <text x="26" y="135" font-size="13" fill="#111827">3d</text>
  <line x1="542" y1="108" x2="542" y2="152" stroke="#111827" stroke-width="1.2" marker-start="url(#arrK35)" marker-end="url(#arrK35)"/>
  <text x="550" y="135" font-size="13" fill="#111827">d</text>
  <line x1="100" y1="228" x2="510" y2="228" stroke="#111827" stroke-width="1.2" marker-start="url(#arrK35)" marker-end="url(#arrK35)"/>
  <text x="300" y="246" font-size="13" fill="#111827">L</text>
</svg>

Figura 5: Enunciado del Problema 35: voladizo troncocónico de longitud $L$, con diámetro $3d$ en el empotramiento y $d$ en el extremo libre, y carga $P$ en el extremo libre.

**Paso 1: esquema y fuerzas internas.** Se coloca el eje $x$ desde el empotramiento y se corta la viga en la sección $x$ (Fig. 6a). El tramo libre tiene longitud $L-x$ y sobre él solo actúa $P$, aplicada en el extremo libre, a la distancia $L-x$ de la sección (Fig. 6b). El equilibrio de fuerzas y de momentos da:

$$V_x=P,\qquad M_x=P\,(L-x). \tag{35}$$

El momento es máximo en el empotramiento, $x=0$:

$$M_{max}=P\,L. \tag{36}$$

<svg viewBox="0 0 680 340" style="max-width:680px;width:100%;height:auto;background:#ffffff;border-radius:8px;display:block;margin:16px auto;font-family:sans-serif;">
  <text x="20" y="22" font-size="13" font-weight="bold" fill="#111827">(a) Corte en sección x</text>
  <path d="M 45,50 L 365,84 A 10 16 0 0 1 365,116 L 45,150 Z" fill="#f3f4f6" stroke="#111827" stroke-width="1.5"/>
  <ellipse cx="45" cy="100" rx="16" ry="50" fill="#e5e7eb" stroke="#111827" stroke-width="1.5"/>
  <ellipse cx="365" cy="100" rx="10" ry="16" fill="#d1d5db" stroke="#111827" stroke-width="1.5"/>
  <ellipse cx="235" cy="100" rx="12" ry="30" fill="none" stroke="#dc2626" stroke-width="1.8" stroke-dasharray="4,3"/>
  <line x1="365" y1="35" x2="365" y2="82" stroke="#dc2626" stroke-width="2" marker-end="url(#arrR35)"/>
  <text x="360" y="28" font-size="13" font-weight="bold" fill="#dc2626">P</text>
  <text x="135" y="166" font-size="12" fill="#111827">x</text>
  <text x="290" y="166" font-size="12" fill="#111827">L − x</text>
  <text x="20" y="198" font-size="13" font-weight="bold" fill="#111827">(b) Tramo libre en equilibrio</text>
  <path d="M 235,230 L 365,244 A 10 16 0 0 1 365,276 L 235,290 Z" fill="#f3f4f6" stroke="#111827" stroke-width="1.5"/>
  <ellipse cx="235" cy="260" rx="12" ry="30" fill="#e5e7eb" stroke="#111827" stroke-width="1.5"/>
  <ellipse cx="365" cy="260" rx="10" ry="16" fill="#d1d5db" stroke="#111827" stroke-width="1.5"/>
  <line x1="235" y1="260" x2="235" y2="318" stroke="#111827" stroke-width="1.8" marker-end="url(#arrK35)"/>
  <text x="212" y="325" font-size="12" fill="#111827">Vₓ</text>
  <path d="M 210,235 A 25 25 0 0 0 210,285" fill="none" stroke="#111827" stroke-width="1.6" marker-end="url(#arrK35)"/>
  <text x="180" y="264" font-size="12" fill="#111827">Mₓ</text>
  <line x1="365" y1="202" x2="365" y2="242" stroke="#dc2626" stroke-width="2" marker-end="url(#arrR35)"/>
  <text x="360" y="196" font-size="13" font-weight="bold" fill="#dc2626">P</text>
  <text x="485" y="65" font-size="13" font-weight="bold" fill="#111827">(c) Sección x–x</text>
  <circle cx="535" cy="165" r="55" fill="#e5e7eb" stroke="#111827" stroke-width="1.6"/>
  <line x1="470" y1="165" x2="600" y2="165" stroke="#6b7280" stroke-dasharray="5,3"/>
  <line x1="535" y1="100" x2="535" y2="230" stroke="#6b7280" stroke-dasharray="5,3"/>
  <text x="472" y="252" font-size="12" fill="#111827">dₓ = d (3 − 2x/L)</text>
</svg>

Figura 6: Problema 35: (a) viga, coordenadas y corte en la sección $x$; (b) tramo libre en equilibrio con $V_x$ y $M_x$; (c) sección transversal $x$–$x$.

**Paso 2: variación de la sección.** El diámetro varía linealmente de $3d$ a $d$ a lo largo de $L$, es decir, disminuye $2d$ en la longitud $L$:

$$d_x=3d-\frac{2d}{L}x=d\left(3-\frac{2x}{L}\right). \tag{37}$$

Comprobación: en $x=0$ da $3d$ y en $x=L$ da $d$. El área y el momento de inercia de la sección circular de diámetro $d_x$ son:

$$A_x=\frac{\pi}{4}d_x^2=\frac{\pi}{4}d^2\left(3-\frac{2x}{L}\right)^2, \tag{38}$$

$$I_x=\frac{\pi}{64}d_x^4=\frac{\pi}{64}d^4\left(3-\frac{2x}{L}\right)^4. \tag{39}$$

Obsérvese el exponente 4 de $I_x$: el momento de inercia depende de la cuarta potencia del diámetro.

**Paso 3: cálculo del esfuerzo.** La fibra extrema está a $y=d_x/2=\dfrac{d}{2}\left(3-\dfrac{2x}{L}\right)$. Entonces:

$$\sigma=\frac{M\,y}{I}=\frac{M_x\,\dfrac{d}{2}\left(3-\dfrac{2x}{L}\right)}{\dfrac{\pi}{64}d^4\left(3-\dfrac{2x}{L}\right)^4}. \tag{40}$$

Agrupando constantes y potencias de $(3-2x/L)$:

$$\sigma=\frac{32\,M_x}{\pi d^3\left(3-\dfrac{2x}{L}\right)^3}=\frac{32\,P\,(L-x)}{\pi d^3\left(3-\dfrac{2x}{L}\right)^3}. \tag{41}$$

Extrayendo $L$ del numerador, $L-x=L(1-x/L)$:

$$\sigma_x=\frac{32\,PL}{\pi d^3}\cdot\frac{1-\dfrac{x}{L}}{\left(3-\dfrac{2x}{L}\right)^3}. \tag{42}$$

Con $\alpha=x/L$ se define el esfuerzo adimensional, dividiendo entre la constante $32PL/(\pi d^3)$ (Tabla 4 y Fig. 7):

$$\sigma'=\frac{\sigma_x}{\dfrac{32PL}{\pi d^3}}=\frac{1-\alpha}{(3-2\alpha)^3},\qquad 0\le\alpha\le1. \tag{43}$$

**Tabla 4:** Problema 35: perfil de esfuerzos $\sigma'(\alpha)$

| $\alpha$ | 0 | 0,25 | 0,50 | 0,75 | 0,90 | 1,00 |
|---|---|---|---|---|---|---|
| $\sigma'$ | 0,0370 | 0,0480 | 0,0625 | 0,0741 | 0,0579 | 0 |

<svg viewBox="0 0 600 240" style="max-width:600px;width:100%;height:auto;background:#ffffff;border-radius:8px;display:block;margin:16px auto;font-family:sans-serif;">
  <line x1="70" y1="195" x2="540" y2="195" stroke="#111827" stroke-width="1.4"/>
  <line x1="70" y1="195" x2="70" y2="25" stroke="#111827" stroke-width="1.4"/>
  <text x="546" y="199" font-size="12" fill="#111827">α = x/L</text>
  <text x="20" y="20" font-size="12" fill="#111827">σ' = σ / (32PL/πd³)</text>
  <path d="M 70,125 C 210,105 340,65 407,55 C 445,50 480,105 510,195" fill="none" stroke="#1d4ed8" stroke-width="2.4"/>
  <circle cx="407" cy="55" r="4.5" fill="#dc2626"/>
  <text x="335" y="42" font-size="12" font-weight="bold" fill="#dc2626">máximo: α = 3/4, σ' = 2/27</text>
  <circle cx="70" cy="125" r="4" fill="#111827"/>
  <text x="80" y="138" font-size="12" fill="#111827">empotramiento: σ' = 1/27</text>
  <text x="65" y="212" font-size="11" fill="#374151">0</text>
  <text x="285" y="212" font-size="11" fill="#374151">0,50</text>
  <text x="400" y="212" font-size="11" fill="#374151">0,75</text>
  <text x="505" y="212" font-size="11" fill="#374151">1,00</text>
</svg>

Figura 7: Problema 35: perfil de esfuerzos $\sigma'(\alpha)$. El esfuerzo crece desde el empotramiento, alcanza su máximo en $\alpha=3/4$ y cae a cero en el extremo libre.

**Paso 4: sección del esfuerzo máximo.** El perfil no es monótono: el momento disminuye con $x$, pero la sección se adelgaza y su módulo resistente disminuye aún más rápido. Derivando (43) con la regla del producto:

$$\frac{d\sigma'}{d\alpha}=-(3-2\alpha)^{-3}+(1-\alpha)(-3)(3-2\alpha)^{-4}(-2)=(3-2\alpha)^{-4}\Big[-(3-2\alpha)+6(1-\alpha)\Big]=\frac{3-4\alpha}{(3-2\alpha)^4}. \tag{44}$$

La derivada se anula en:

$$3-4\alpha=0\ \Rightarrow\ \alpha=\frac34\quad\left(x=\frac{3L}{4}\right). \tag{45}$$

En ese punto $\sigma'=\dfrac{1/4}{(3/2)^3}=\dfrac{2}{27}$, de donde:

$$\sigma_{max}=\frac{32PL}{\pi d^3}\cdot\frac{2}{27}=\frac{64\,PL}{27\,\pi\,d^3}\approx0{,}7545\,\frac{PL}{d^3}. \tag{46}$$

**Paso 5: cálculo del giro.** Se sustituye en (32) el momento $M_x=P(L-x)$ y la inercia $I_x$:

$$\theta=\int_0^L\frac{P\,(L-x)}{E\,\dfrac{\pi}{64}d^4\left(3-\dfrac{2x}{L}\right)^4}\,dx=\frac{64\,P}{E\pi d^4}\int_0^L\frac{L-x}{\left(3-\dfrac{2x}{L}\right)^4}\,dx. \tag{47}$$

Con el cambio de variable adimensional $u=x/L$, $du=dx/L$:

$$\theta=\frac{64\,PL^2}{E\pi d^4}\int_0^1\frac{1-u}{(3-2u)^4}\,du. \tag{48}$$

Resolviendo con $w=3-2u$ ($1-u=\frac{w-1}{2}$ y $du=-\frac{dw}{2}$, límites invertidos de $w=1$ a $w=3$):

$$\int_0^1\frac{1-u}{(3-2u)^4}\,du=\frac14\int_1^3\frac{w-1}{w^4}\,dw=\frac14\int_1^3\left(w^{-3}-w^{-4}\right)dw=\frac14\left[-\frac{1}{2w^2}+\frac{1}{3w^3}\right]_1^3. \tag{49}$$

$$\int_0^1\frac{1-u}{(3-2u)^4}\,du=\frac{5}{162}. \tag{50}$$

Entonces:

$$\theta=\frac{64\cdot5}{162}\frac{PL^2}{E\pi d^4}=\frac{160}{81}\frac{PL^2}{E\pi d^4}\approx0{,}6287\,\frac{PL^2}{Ed^4}\ \text{rad}. \tag{51}$$

**Paso 6: cálculo de la deflexión.** Se aplica (33), con el brazo $L-x$:

$$\delta=\int_0^L(L-x)\frac{P\,(L-x)}{E\,\dfrac{\pi}{64}d^4\left(3-\dfrac{2x}{L}\right)^4}\,dx=\frac{64\,P}{E\pi d^4}\int_0^L\frac{(L-x)^2}{\left(3-\dfrac{2x}{L}\right)^4}\,dx. \tag{52}$$

Con $u=x/L$:

$$\delta=\frac{64\,PL^3}{E\pi d^4}\int_0^1\frac{(1-u)^2}{(3-2u)^4}\,du. \tag{53}$$

Con $w=3-2u$, $(1-u)^2=\frac{(w-1)^2}{4}$, la integral vale $\frac{1}{81}$:

$$\int_0^1\frac{(1-u)^2}{(3-2u)^4}\,du=\frac18\int_1^3\frac{(w-1)^2}{w^4}\,dw=\frac18\int_1^3\left(w^{-2}-2w^{-3}+w^{-4}\right)dw=\frac18\left[-\frac1w+\frac1{w^2}-\frac1{3w^3}\right]_1^3. \tag{54}$$

$$\delta_{max}=\frac{64}{81}\frac{PL^3}{E\pi d^4}\approx0{,}2515\,\frac{PL^3}{Ed^4}. \tag{55}$$

**Paso 7: comparación con la viga de sección constante ($D = 3d$, $I_{ref}=\dfrac{81\pi d^4}{64}$).**

$$\sigma_{ref}=\frac{32\,PL}{\pi(3d)^3}=\frac{32\,PL}{27\,\pi d^3}, \tag{56}$$

$$\theta_{ref}=\frac{PL^2}{2EI_{ref}}=\frac{32}{81}\frac{PL^2}{E\pi d^4}, \tag{57}$$

$$\delta_{ref}=\frac{PL^3}{3EI_{ref}}=\frac{64}{243}\frac{PL^3}{E\pi d^4}. \tag{58}$$

Las razones respecto a la viga prismática de referencia son:

$$\frac{\sigma_{max}}{\sigma_{ref}}=\frac{64/27}{32/27}=2,\qquad\frac{\delta_{max}}{\delta_{ref}}=\frac{64/81}{64/243}=3,\qquad\frac{\theta}{\theta_{ref}}=\frac{160/81}{32/81}=5. \tag{59}$$

## 4. Problema 36: voladizo de altura variable con carga uniforme y puntual

**Enunciado.** Determine en cuáles secciones transversales de las vigas se desarrollarán los esfuerzos normales máximos, y cuántas veces $\sigma_{max}$, $|f|_{max}$ y $|\theta|_{max}$ son mayores que en vigas similares de sección transversal constante (máxima). Además, calcule la máxima deflexión de la viga y el giro en el extremo libre.

**Datos y supuesto.** Voladizo de longitud $L$ y sección rectangular de ancho $b$ constante y altura que disminuye linealmente de $3h$ a $h$. Carga uniforme $q$ sobre toda la longitud y carga concentrada $P=3qL$ en el extremo libre.

<svg viewBox="0 0 640 285" style="max-width:640px;width:100%;height:auto;background:#ffffff;border-radius:8px;display:block;margin:16px auto;font-family:sans-serif;">
  <polygon points="80,55 118,75 118,245 80,225" fill="#d1d5db" stroke="#111827" stroke-width="1.6"/>
  <polygon points="100,80 510,122 548,100 138,58" fill="#e5e7eb" stroke="#111827" stroke-width="1.6"/>
  <polygon points="510,122 548,100 548,144 510,166" fill="#d1d5db" stroke="#111827" stroke-width="1.6"/>
  <polygon points="100,80 510,122 510,166 100,208" fill="#f3f4f6" stroke="#111827" stroke-width="1.6"/>
  <line x1="119" y1="35" x2="529" y2="35" stroke="#1d4ed8" stroke-width="1.8"/>
  <line x1="130" y1="35" x2="130" y2="68" stroke="#1d4ed8" stroke-width="1.4" marker-end="url(#arrB)"/>
  <line x1="195" y1="35" x2="195" y2="75" stroke="#1d4ed8" stroke-width="1.4" marker-end="url(#arrB)"/>
  <line x1="260" y1="35" x2="260" y2="82" stroke="#1d4ed8" stroke-width="1.4" marker-end="url(#arrB)"/>
  <line x1="325" y1="35" x2="325" y2="89" stroke="#1d4ed8" stroke-width="1.4" marker-end="url(#arrB)"/>
  <line x1="390" y1="35" x2="390" y2="96" stroke="#1d4ed8" stroke-width="1.4" marker-end="url(#arrB)"/>
  <line x1="455" y1="35" x2="455" y2="103" stroke="#1d4ed8" stroke-width="1.4" marker-end="url(#arrB)"/>
  <text x="290" y="25" font-size="13" font-weight="bold" fill="#1d4ed8">q</text>
  <line x1="529" y1="22" x2="529" y2="108" stroke="#dc2626" stroke-width="2.4" marker-end="url(#arrR35)"/>
  <text x="536" y="34" font-size="13" font-weight="bold" fill="#dc2626">P = 3qL</text>
  <text x="48" y="148" font-size="13" fill="#111827">3h</text>
  <text x="560" y="130" font-size="13" fill="#111827">h</text>
  <text x="300" y="255" font-size="13" fill="#111827">L</text>
</svg>

Figura 8: Enunciado del Problema 36: voladizo de sección rectangular, con altura $3h$ en el empotramiento y $h$ en el extremo libre, carga uniforme $q$ en toda la longitud $L$ y carga concentrada $P=3qL$ en el extremo libre.

**Paso 1: esquema y fuerzas internas.** Se corta la viga en la sección $x$ (Fig. 9). El tramo libre, de longitud $L-x$, soporta la carga uniforme $q$ sobre esa longitud (resultante $q(L-x)$, aplicada a $(L-x)/2$ de la sección) y la carga concentrada $3qL$ en el extremo, a la distancia $L-x$. Las fuerzas internas son:

$$V_x=q\,(L-x)+3qL=4qL-q\,x=qL\left(4-\frac{x}{L}\right), \tag{60}$$

$$M_x=3qL(L-x)+\frac12q\,(L-x)^2=qL^2\left[3\left(1-\frac{x}{L}\right)+\frac12\left(1-\frac{x}{L}\right)^2\right]. \tag{61}$$

En el empotramiento ($x=0$): $M_{max}=3{,}5\,qL^2$. En el extremo libre ($x=L$): $M=0$.

<svg viewBox="0 0 680 340" style="max-width:680px;width:100%;height:auto;background:#ffffff;border-radius:8px;display:block;margin:16px auto;font-family:sans-serif;">
  <text x="20" y="22" font-size="13" font-weight="bold" fill="#111827">(a) Viga 3D y corte en x</text>
  <polygon points="45,60 365,92 395,75 75,43" fill="#e5e7eb" stroke="#111827" stroke-width="1.4"/>
  <polygon points="45,60 365,92 365,124 45,156" fill="#f3f4f6" stroke="#111827" stroke-width="1.4"/>
  <polygon points="365,92 395,75 395,107 365,124" fill="#d1d5db" stroke="#111827" stroke-width="1.4"/>
  <line x1="60" y1="28" x2="380" y2="28" stroke="#1d4ed8" stroke-width="1.6"/>
  <line x1="380" y1="18" x2="380" y2="82" stroke="#dc2626" stroke-width="2" marker-end="url(#arrR35)"/>
  <text x="386" y="28" font-size="12" font-weight="bold" fill="#dc2626">3qL</text>
  <polygon points="235,79 265,62 265,119 235,136" fill="none" stroke="#dc2626" stroke-width="1.8" stroke-dasharray="4,3"/>
  <text x="135" y="172" font-size="12" fill="#111827">x</text>
  <text x="290" y="172" font-size="12" fill="#111827">L − x</text>
  <text x="20" y="202" font-size="13" font-weight="bold" fill="#111827">(b) Tramo libre en equilibrio</text>
  <polygon points="235,235 365,248 395,231 265,218" fill="#e5e7eb" stroke="#111827" stroke-width="1.4"/>
  <polygon points="235,235 365,248 365,280 235,293" fill="#f3f4f6" stroke="#111827" stroke-width="1.4"/>
  <polygon points="365,248 395,231 395,263 365,280" fill="#d1d5db" stroke="#111827" stroke-width="1.4"/>
  <line x1="235" y1="264" x2="235" y2="320" stroke="#111827" stroke-width="1.8" marker-end="url(#arrK35)"/>
  <text x="212" y="325" font-size="12" fill="#111827">Vₓ</text>
  <path d="M 210,240 A 24 24 0 0 0 210,288" fill="none" stroke="#111827" stroke-width="1.6" marker-end="url(#arrK35)"/>
  <text x="180" y="268" font-size="12" fill="#111827">Mₓ</text>
  <line x1="380" y1="196" x2="380" y2="238" stroke="#dc2626" stroke-width="2" marker-end="url(#arrR35)"/>
  <text x="386" y="206" font-size="12" font-weight="bold" fill="#dc2626">3qL</text>
  <text x="485" y="65" font-size="13" font-weight="bold" fill="#111827">(c) Sección x–x</text>
  <rect x="495" y="95" width="75" height="125" fill="#e5e7eb" stroke="#111827" stroke-width="1.6"/>
  <text x="470" y="162" font-size="12" fill="#111827">hₓ</text>
  <text x="528" y="238" font-size="12" fill="#111827">b</text>
  <text x="472" y="260" font-size="12" fill="#111827">hₓ = h (3 − 2x/L)</text>
</svg>

Figura 9: Problema 36: (a) viga, cargas y corte en la sección $x$; (b) tramo libre en equilibrio con $V_x$ y $M_x$; (c) sección rectangular $x$–$x$.

**Paso 2: variación del peralte.** La altura disminuye linealmente de $3h$ a $h$:

$$h_x=3h-\frac{2h}{L}x=h\left(3-\frac{2x}{L}\right). \tag{62}$$

El momento de inercia del rectángulo varía con el cubo de la altura:

$$I_x=\frac1{12}b\,h_x^3=\frac1{12}b\,h^3\left(3-\frac{2x}{L}\right)^3. \tag{63}$$

**Paso 3: cálculo del esfuerzo normal.** Con $c=h_x/2$, el esfuerzo extremo es:

$$\sigma=\frac{M_x\,c}{I_x}=\frac{M_x\,(h_x/2)}{b\,h_x^3/12}=\frac{6\,M_x}{b\,h_x^2}. \tag{64}$$

Sustituyendo $h_x$ y $M_x$ de (61):

$$\sigma=\frac{6\,qL^2}{b\,h^2}\cdot\frac{3\left(1-\dfrac{x}{L}\right)+\dfrac12\left(1-\dfrac{x}{L}\right)^2}{\left(3-\dfrac{2x}{L}\right)^2}. \tag{65}$$

Con $\alpha=x/L$, se define el esfuerzo adimensional (Tabla 5 y Fig. 10):

$$\sigma'=\frac{\sigma}{\dfrac{6\,qL^2}{b\,h^2}}=\frac{3(1-\alpha)+\dfrac12(1-\alpha)^2}{(3-2\alpha)^2}. \tag{66}$$

$$\sigma'=\frac{6(1-\alpha)+(1-\alpha)^2}{2(3-2\alpha)^2}=\frac{(1-\alpha)\big[6+(1-\alpha)\big]}{2(3-2\alpha)^2}=\frac{(1-\alpha)(7-\alpha)}{2(3-2\alpha)^2},\qquad0\le\alpha\le1. \tag{67}$$

**Tabla 5:** Problema 36: perfil de esfuerzos $\sigma'(\alpha)$

| $\alpha$ | 0 | 0,2 | 0,4 | 0,6 | 0,8 | 1,0 |
|---|---|---|---|---|---|---|
| $\sigma'$ | 0,3889 | 0,4024 | 0,4091 | 0,3951 | 0,3163 | 0 |

**Paso 4: sección del esfuerzo máximo.** Derivando (67) mediante la regla del cociente:

$$\frac{d\sigma'}{d\alpha}=\frac{N'D-ND'}{D^2}=\frac{(3-2\alpha)\Big[2(-8+2\alpha)(3-2\alpha)+8(7-8\alpha+\alpha^2)\Big]}{4(3-2\alpha)^4}=\frac{(3-2\alpha)(8-20\alpha)}{4(3-2\alpha)^4}=\frac{2-5\alpha}{(3-2\alpha)^3}. \tag{68}$$

La derivada se anula en:

$$2-5\alpha=0\ \Rightarrow\ \alpha=\frac25\quad(x=0{,}4L), \tag{69}$$

En ese punto:

$$\sigma'=\frac{(0{,}6)(6{,}6)}{2\,(2{,}2)^2}=\frac{3{,}96}{9{,}68}=\frac9{22}, \tag{70}$$

$$\sigma_{max}=\frac{6\,qL^2}{b\,h^2}\cdot\frac9{22}=\frac{27\,qL^2}{11\,b\,h^2}\approx2{,}455\,\frac{qL^2}{bh^2}. \tag{71}$$

Comparando con la viga prismática de altura $3h$ constante ($\sigma_{ref}=\frac{7\,qL^2}{3\,b\,h^2}$):

$$\frac{\sigma_{max}}{\sigma_{ref}}=\frac{27/11}{7/3}=\frac{81}{77}\approx1{,}05. \tag{72}$$

<svg viewBox="0 0 600 240" style="max-width:600px;width:100%;height:auto;background:#ffffff;border-radius:8px;display:block;margin:16px auto;font-family:sans-serif;">
  <line x1="70" y1="195" x2="540" y2="195" stroke="#111827" stroke-width="1.4"/>
  <line x1="70" y1="195" x2="70" y2="25" stroke="#111827" stroke-width="1.4"/>
  <text x="546" y="199" font-size="12" fill="#111827">α = x/L</text>
  <text x="20" y="20" font-size="12" fill="#111827">σ' = σ / (6qL²/bh²)</text>
  <path d="M 70,68 C 145,62 215,58 246,58 C 365,58 455,110 510,195" fill="none" stroke="#1d4ed8" stroke-width="2.4"/>
  <circle cx="246" cy="58" r="4.5" fill="#dc2626"/>
  <text x="195" y="44" font-size="12" font-weight="bold" fill="#dc2626">máximo: α = 2/5, σ' = 9/22</text>
  <circle cx="70" cy="68" r="4" fill="#111827"/>
  <text x="80" y="84" font-size="12" fill="#111827">empotramiento: σ' = 7/18</text>
  <text x="65" y="212" font-size="11" fill="#374151">0</text>
  <text x="238" y="212" font-size="11" fill="#374151">0,40</text>
  <text x="505" y="212" font-size="11" fill="#374151">1,00</text>
</svg>

Figura 10: Problema 36: perfil de esfuerzos $\sigma'(\alpha)$.

**Paso 5: cálculo del giro.** Se sustituyen (61) y (63) en (32):

$$\theta=\int_0^L\frac{qL^2\left[3\left(1-\dfrac xL\right)+\dfrac12\left(1-\dfrac xL\right)^2\right]}{E\,\dfrac1{12}b\,h^3\left(3-\dfrac{2x}{L}\right)^3}\,dx. \tag{73}$$

Con $u=x/L$ y $dx=L\,du$:

$$\theta=\frac{12\,qL^3}{E\,b\,h^3}\int_0^1\frac{3(1-u)+\dfrac12(1-u)^2}{(3-2u)^3}\,du. \tag{74}$$

$$\theta=\frac{6\,qL^3}{E\,b\,h^3}\int_0^1\frac{6(1-u)+(1-u)^2}{(3-2u)^3}\,du,\qquad6(1-u)+(1-u)^2=(1-u)(7-u). \tag{75}$$

Haciendo $w=3-2u$ se integra término a término:

$$\int_0^1\frac{(1-u)(7-u)}{(3-2u)^3}\,du=\frac18\int_1^3\frac{w^2+10w-11}{w^3}\,dw=\frac18\int_1^3\left(\frac1w+\frac{10}{w^2}-\frac{11}{w^3}\right)dw=\frac18\left[\ln w-\frac{10}{w}+\frac{11}{2w^2}\right]_1^3. \tag{76}$$

$$\theta=6\left(\frac{\ln3}8+\frac29\right)\frac{qL^3}{Ebh^3}=\left(\frac34\ln3+\frac43\right)\frac{qL^3}{Ebh^3}\approx2{,}157\,\frac{qL^3}{Ebh^3}\ \text{rad}. \tag{77}$$

**Paso 6: cálculo de la deflexión.** Aplicando (33) con el brazo $L-x=L(1-u)$ y $w=3-2u$:

$$\delta=\frac{6\,qL^4}{E\,b\,h^3}\int_0^1\frac{(1-u)^2(7-u)}{(3-2u)^3}\,du. \tag{78}$$

$$\int_0^1\frac{(1-u)^2(7-u)}{(3-2u)^3}\,du=\frac1{16}\int_1^3\left(1+\frac9w-\frac{21}{w^2}+\frac{11}{w^3}\right)dw=\frac1{16}\left[w+9\ln w+\frac{21}{w}-\frac{11}{2w^2}\right]_1^3. \tag{79}$$

$$\delta_{max}=6\left(\frac9{16}\ln3-\frac49\right)\frac{qL^4}{Ebh^3}=\left(\frac{27}8\ln3-\frac83\right)\frac{qL^4}{Ebh^3}\approx1{,}041\,\frac{qL^4}{Ebh^3}. \tag{80}$$

**Paso 7: comparación con la viga de sección constante ($b \times 3h$, $I_{ref}=\dfrac{9\,bh^3}4$).**

$$\theta_{ref}=\frac{PL^2}{2EI_{ref}}+\frac{qL^3}{6EI_{ref}}=\left(\frac32+\frac16\right)\frac{qL^3}{EI_{ref}}=\frac{20}{27}\frac{qL^3}{Ebh^3}, \tag{81}$$

$$\delta_{ref}=\frac{PL^3}{3EI_{ref}}+\frac{qL^4}{8EI_{ref}}=\left(1+\frac18\right)\frac{qL^4}{EI_{ref}}=\frac12\frac{qL^4}{Ebh^3}. \tag{82}$$

$$\frac{\theta}{\theta_{ref}}=\frac{27}{20}\left(\frac34\ln3+\frac43\right)\approx2{,}91,\qquad\frac{\delta_{max}}{\delta_{ref}}=2\left(\frac{27}8\ln3-\frac83\right)\approx2{,}08. \tag{83}$$

## 5. Problema 37: voladizo troncocónico con carga triangular

**Enunciado.** Determine en cuáles secciones transversales de las vigas se desarrollarán los esfuerzos normales máximos, y cuántas veces $\sigma_{max}$, $|f|_{max}$ y $|\theta|_{max}$ son mayores que en vigas similares de sección transversal constante (máxima). Además, calcule la máxima deflexión de la viga y el giro máximo.

**Datos.** Voladizo de sección circular, con diámetro $3d$ en $x=0$ y $d$ en $x=L$, que varía de forma lineal. Carga distribuida triangular $q(x)=q\,(x/L)$ hacia abajo. El módulo $E$ es constante.

<svg viewBox="0 0 640 285" style="max-width:640px;width:100%;height:auto;background:#ffffff;border-radius:8px;display:block;margin:16px auto;font-family:sans-serif;">
  <polygon points="85,65 115,80 115,245 85,230" fill="#d1d5db" stroke="#111827" stroke-width="1.6"/>
  <path d="M 100,95 L 510,138 A 14 22 0 0 1 510,182 L 100,225 Z" fill="#f3f4f6" stroke="#111827" stroke-width="1.6"/>
  <ellipse cx="100" cy="160" rx="22" ry="65" fill="#e5e7eb" stroke="#111827" stroke-width="1.6"/>
  <ellipse cx="510" cy="160" rx="14" ry="22" fill="#d1d5db" stroke="#111827" stroke-width="1.6"/>
  <polygon points="100,90 510,133 510,32" fill="#dbeafe" fill-opacity="0.7" stroke="#1d4ed8" stroke-width="1.6"/>
  <line x1="182" y1="78" x2="182" y2="97" stroke="#1d4ed8" stroke-width="1.5" marker-end="url(#arrB)"/>
  <line x1="264" y1="67" x2="264" y2="106" stroke="#1d4ed8" stroke-width="1.5" marker-end="url(#arrB)"/>
  <line x1="346" y1="55" x2="346" y2="115" stroke="#1d4ed8" stroke-width="1.5" marker-end="url(#arrB)"/>
  <line x1="428" y1="44" x2="428" y2="124" stroke="#1d4ed8" stroke-width="1.5" marker-end="url(#arrB)"/>
  <line x1="510" y1="32" x2="510" y2="131" stroke="#1d4ed8" stroke-width="1.5" marker-end="url(#arrB)"/>
  <text x="520" y="38" font-size="14" font-weight="bold" fill="#1d4ed8">q</text>
  <text x="48" y="165" font-size="13" fill="#111827">3d</text>
  <text x="535" y="165" font-size="13" fill="#111827">d</text>
  <text x="300" y="262" font-size="13" fill="#111827">L</text>
</svg>

Figura 11: Enunciado del Problema 37: voladizo troncocónico de longitud $L$, con diámetro $3d$ en el empotramiento y $d$ en el extremo libre, y carga triangular creciente de 0 a $q$ hacia el extremo libre.

**Paso 1: esquema y fuerzas internas.** Se corta la viga en la sección $x$ (Fig. 12a). El tramo libre tiene longitud $L-x$ y sobre él actúa una carga trapezoidal cuya intensidad pasa de $q\,(x/L)$ en el corte a $q$ en el extremo libre (Fig. 12b). Descomponiendo el trapecio en un rectángulo y un triángulo, el equilibrio da:

$$V_x=\frac{q\,x\,(L-x)}{L}+\frac{q\,(L-x)^2}{2L}=\frac{qL}2\left[1-\left(\frac xL\right)^2\right], \tag{84}$$

$$M_x=\frac{q\,x\,(L-x)^2}{2L}+\frac{q\,(L-x)^3}{3L}=\frac{qL^2}6\left(1-\frac xL\right)^2\left(2+\frac xL\right). \tag{85}$$

El momento es máximo en el empotramiento, $x=0$: $M_{max}=qL^2/3$.

<svg viewBox="0 0 680 340" style="max-width:680px;width:100%;height:auto;background:#ffffff;border-radius:8px;display:block;margin:16px auto;font-family:sans-serif;">
  <text x="20" y="22" font-size="13" font-weight="bold" fill="#111827">(a) Carga triangular y corte en x</text>
  <path d="M 45,65 L 365,98 A 10 16 0 0 1 365,130 L 45,163 Z" fill="#f3f4f6" stroke