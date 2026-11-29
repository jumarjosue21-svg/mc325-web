> **Resumen.** Se resuelven seis problemas completos de vigas de sección variable: (1) una viga simplemente apoyada con carga triangular resuelta mediante integración numérica (con su tabla completa de 40 tramos y diagramas), y (2) cinco problemas resueltos en forma analítica cerrada mediante cambio de variable adimensional (Problemas 35 a 39), abarcando voladizos y vigas simplemente apoyadas simétricas de sección circular troncocónica y rectangular de peralte variable.

## 1. Ejemplo: viga simplemente apoyada con carga triangular (integración numérica)

Calcular la deflexión máxima de la viga de sección variablemente continua mostrada en la Fig. 1, que está sometida a la acción de una carga que varía linealmente desde $q_1$ hasta $q_2$. Considere los siguientes valores: $q_1=0$, $q_2=20$ kN/m, $h_1=0{,}20$ m, $h_2=0{,}5$ m, $L=5$ m, $E=200$ GPa.

<script type="text/tikz">
\begin{tikzpicture}[>=stealth]
% (a) Vista 3D de la viga de peralte variable
\node[anchor=west] at (-0.8,3.6) {\textbf{(a) Viga 3D y carga distribuida triangular}};
% Cara trasera (profundidad dx=0.8, dy=0.5)
\fill[gray!12] (0.8,0.5)--(8.8,0.5)--(8.8,-0.75)--(0.8,0)--cycle;
\draw[thick,gray!70] (0.8,0.5)--(8.8,0.5)--(8.8,-0.75);
% Cara superior inclinada en profundidad
\fill[gray!20] (0,0)--(8,0)--(8.8,0.5)--(0.8,0.5)--cycle;
\draw[thick] (0,0)--(8,0)--(8.8,0.5)--(0.8,0.5)--cycle;
% Cara lateral derecha 3D
\fill[gray!35] (8,0)--(8.8,0.5)--(8.8,-0.75)--(8,-1.25)--cycle;
\draw[thick] (8,0)--(8.8,0.5)--(8.8,-0.75)--(8,-1.25)--cycle;
% Cara frontal
\fill[gray!8] (0,0)--(8,0)--(8,-1.25)--(0,-0.5)--cycle;
\draw[thick] (0,0)--(8,0)--(8,-1.25)--(0,-0.5)--cycle;
% Carga triangular sobre el eje superior
\fill[blue!12] (0.4,0.25)--(8.4,0.25)--(8.4,2.25)--cycle;
\draw[thick,blue] (0.4,0.25)--(8.4,0.25)--(8.4,2.25)--cycle;
\foreach \x in {1.4,2.4,3.4,4.4,5.4,6.4,7.4,8.4}{
  \draw[->,thick,blue] (\x,{0.25+2*(\x-0.4)/8})--(\x,0.27);
}
\node[blue] at (0.0,0.6) {$q_1=0$};
\node[blue] at (8.9,2.25) {$q_2$};
% Apoyos 3D
\draw[thick,fill=gray!30] (0,-0.5)--(-0.3,-1.05)--(0.3,-1.05)--cycle;
\draw[thick,fill=gray!30] (8,-1.25)--(7.7,-1.8)--(8.3,-1.8)--cycle;
\draw[thick] (7.6,-1.9)--(8.4,-1.9);
% Cotas
\draw[<->] (-0.8,0)--(-0.8,-0.5) node[midway,left]{$h_1$};
\draw[<->] (9.3,0.5)--(9.3,-0.75) node[midway,right]{$h_2$};
\draw[<->] (0,-2.3)--(8,-2.3) node[midway,below]{$L$};
% (b) Discretizacion
\begin{scope}[yshift=-5.8cm]
\node[anchor=west] at (-0.8,1.3) {\textbf{(b) Discretización en $n=40$ tramos de longitud $\Delta x$}};
\fill[gray!12] (0,0)--(8,0)--(8,-1.25)--(0,-0.5)--cycle;
\draw[thick] (0,0)--(8,0)--(8,-1.25)--(0,-0.5)--cycle;
\foreach \i in {1,2,3,4,5,6,7}{\draw[gray!80,dashed] (\i,0)--(\i,{-0.5-0.75*\i/8});}
\draw[<->] (0,0.35)--(1,0.35) node[midway,above]{$\Delta x$};
\node at (4.5,0.65) {$\Delta x\quad \Delta x\quad \cdots\quad \Delta x$ (40 tramos)};
\draw[<->] (-0.8,0)--(-0.8,-0.5) node[midway,left]{$h_1$};
\draw[<->] (8.6,0)--(8.6,-1.25) node[midway,right]{$h_2$};
\draw[<->] (0,-1.8)--(8,-1.8) node[midway,below]{$L$};
\end{scope}
\end{tikzpicture}
</script>

Figura 1: Viga del ejemplo: (a) vista tridimensional con la carga triangular; (b) discretización en tramos de longitud $\Delta x$.

**Solución.** La viga se divide en 40 tramos de $\Delta x=0{,}125$ m y se aplican las ecuaciones de integración numérica por trapecios y la corrección del giro inicial, con $q(x)=4x$ kN/m, $h(x)=0{,}20+0{,}06\,x$ m e $I(x)=bh^3/12$. La tabla completa de resultados se presenta en la Tabla 2 al final de esta sección. Los diagramas de carga, cortante, momento flector, momento reducido, giro y deflexión se muestran en las Figs. 2, 3 y 4.

**Resultados obtenidos.** De la tabla: $V_0=16{,}6719$ kN; momento máximo $M=32{,}0742$ kN·m en $x=2{,}875$ m (donde $V$ cambia de signo); giro en el apoyo izquierdo $\theta(0)=-4{,}058\mathrm{E}{-07}$; giro en el apoyo derecho $\theta(L)=+2{,}697\mathrm{E}{-07}$; deflexión máxima $|w|=5{,}045\mathrm{E}{-07}$ en $x=2{,}25$ m, donde el giro se anula (interpolando, $x\approx2{,}21$ m).

> **Comentario sobre unidades.** $M/EI=5{,}593\mathrm{E}{-08}$ en $x=0{,}125$ m solo se obtiene con $M$ en kN·m y $EI$ en N·m² ($E=200\mathrm{E}9$ Pa): las columnas $M/EI$, $\theta'$, $w'$, $\theta$ y $w$ de la tabla están en unidades mixtas y deben multiplicarse por $10^3$ para expresarse en rad y m. Con unidades coherentes, la deflexión máxima es $5{,}045\mathrm{E}{-04}$ m $=0{,}505$ mm (Tabla 1). El ancho $b=0{,}25$ m no figura en el enunciado; se dedujo de $I(0)=1{,}667\times10^{-4}$ m⁴ de la tabla.

<script type="text/tikz">
\begin{tikzpicture}[>=stealth,x=1.25cm,y=0.16cm]
% Carga
\draw[->] (0,0)--(5.4,0) node[right]{$x$ (m)};
\draw[->] (0,0)--(0,22) node[above]{Carga $q$ (kN/m)};
\foreach \x in {0,1,2,3,4,5}{\draw (\x,0.4)--(\x,-0.4) node[below,font=\scriptsize]{\x};}
\foreach \y in {0,5,10,15,20}{\draw (0.05,\y)--(-0.05,\y) node[left,font=\scriptsize]{\y};}
\fill[blue!10] (0,0)--(5,20)--(5,0)--cycle;
\draw[thick,blue] (0,0)--(5,20); \node[blue] at (1.5,17) {Carga $q(x)$};
% Cortante
\begin{scope}[xshift=7.8cm,y=0.1cm]
\draw[->] (0,0)--(5.4,0) node[right]{$x$ (m)};
\draw[->] (0,-38)--(0,22) node[above]{Cortante $V$ (kN)};
\foreach \x in {0,1,2,3,4,5}{\draw (\x,1)--(\x,-1) node[above,font=\scriptsize,yshift=8pt]{\x};}
\foreach \y in {-20,0}{\draw (0.05,\y)--(-0.05,\y) node[left,font=\scriptsize]{\y};}
\draw[thick,blue] plot[smooth] coordinates {(0,16.67)(0.5,16.17)(1,14.67)(1.5,12.17)(2,8.67)(2.5,4.17)(3,-1.33)(3.5,-7.83)(4,-15.33)(4.5,-23.83)(5,-33.33)};
\node[blue] at (1.5,-18) {Cortante $V(x)$};
\end{scope}
\end{tikzpicture}
</script>

Figura 2: Diagrama de cargas y diagrama de fuerzas cortantes.

**Tabla 1:** Resultados del ejemplo

| Magnitud | Valor de la tabla | Con unidades coherentes | Unidad |
|---|---|---|---|
| $V_0$ | 16,6719 | 16,6719 | kN |
| $M_{max}$ | 32,0742 | 32,0742 | kN·m |
| $\theta(0)$ | −4,058E−07 | −4,058E−04 | rad |
| $\theta(L)$ | +2,697E−07 | +2,697E−04 | rad |
| $\lvert w\rvert_{max}$ ($n=40$) | 5,045E−07 | 5,045E−04 (0,505 mm) | m |

<script type="text/tikz">
\begin{tikzpicture}[>=stealth,x=1.25cm,y=0.12cm]
\draw[->] (0,0)--(5.4,0) node[right]{$x$ (m)};
\draw[->] (0,0)--(0,36) node[above]{Momento $M$ (kN$\cdot$m)};
\foreach \x in {0,1,2,3,4,5}{\draw (\x,0.5)--(\x,-0.5) node[below,font=\scriptsize]{\x};}
\foreach \y in {0,10,20,30}{\draw (0.05,\y)--(-0.05,\y) node[left,font=\scriptsize]{\y};}
\draw[thick,blue] plot[smooth] coordinates {(0,0)(0.5,8.25)(1,16)(1.5,22.75)(2,28)(2.5,31.25)(3,32)(3.5,29.75)(4,24)(4.5,14.25)(5,0)};
\node[blue] at (2.5,35) {Momento flector $M(x)$};
\begin{scope}[xshift=7.8cm,y=1.4cm]
\draw[->] (0,0)--(5.4,0) node[right]{$x$ (m)};
\draw[->] (0,0)--(0,2.7) node[above]{$M/EI\ (\times10^{-7})$};
\foreach \x in {0,1,2,3,4,5}{\draw (\x,0.04)--(\x,-0.04) node[below,font=\scriptsize]{\x};}
\foreach \y in {0,1,2}{\draw (0.05,\y)--(-0.05,\y) node[left,font=\scriptsize]{\y,0};}
\draw[thick,blue] plot[smooth] coordinates {(0,0)(0.125,0.5593)(0.5,1.627)(1,2.185)(1.375,2.255)(1.5,2.239)(2,2.051)(2.5,1.749)(3,1.400)(3.5,1.036)(4,0.6762)(4.5,0.3294)(5,0)};
\node[blue] at (3.3,2.5) {Momento reducido};
\end{scope}
\end{tikzpicture}
</script>

Figura 3: Diagrama de momentos flectores y de momentos reducidos (unidades de la tabla).

<script type="text/tikz">
\begin{tikzpicture}[>=stealth,x=1.25cm,y=0.9cm]
\draw[->] (0,-4.5)--(5.4,-4.5) node[right]{$x$ (m)};
\draw[->] (0,-4.5)--(0,3.4) node[above]{Giro $\theta\ (\times10^{-7})$};
\foreach \x in {0,1,2,3,4,5}{\draw (\x,-4.5)--(\x,-4.6) node[below,font=\scriptsize]{\x};}
\foreach \y in {-4,-2,0,2}{\draw (0.05,\y)--(-0.05,\y) node[left,font=\scriptsize]{\y};}
\draw[gray] (0,0)--(5.4,0);
\draw[thick,blue] plot[smooth] coordinates {(0,-4.058)(0.5,-3.591)(1,-2.611)(1.5,-1.492)(2,-0.413)(2.21,0)(2.5,0.5399)(3,1.328)(3.5,1.937)(4,2.365)(4.5,2.616)(5,2.697)};
\node[blue] at (3.5,-1.5) {Giro $\theta(x)$};
\begin{scope}[xshift=7.8cm]
\draw[->] (0,-5.5)--(5.4,-5.5) node[right]{$x$ (m)};
\draw[->] (0,-5.5)--(0,1) node[above]{Deflexi\'on $w\ (\times10^{-7})$};
\foreach \x in {0,1,2,3,4,5}{\draw (\x,-5.5)--(\x,-5.6) node[below,font=\scriptsize]{\x};}
\foreach \y in {-4,-2,0}{\draw (0.05,\y)--(-0.05,\y) node[left,font=\scriptsize]{\y};}
\draw[gray] (0,0)--(5.4,0);
\draw[thick,blue] plot[smooth] coordinates {(0,0)(0.5,-1.944)(1,-3.505)(1.5,-4.532)(2,-5.004)(2.25,-5.045)(2.5,-4.966)(3,-4.493)(3.5,-3.669)(4,-2.587)(4.5,-1.335)(5,0)};
\node[blue] at (3.8,-1.0) {Deflexi\'on $w(x)$};
\end{scope}
\end{tikzpicture}
</script>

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

<script type="text/tikz">
\begin{tikzpicture}[>=stealth]
% Placa de empotramiento 3D
\fill[gray!28] (-0.3,-2.1)--(0.3,-1.7)--(0.3,2.3)--(-0.3,1.9)--cycle;
\draw[thick] (-0.3,-2.1)--(0.3,-1.7)--(0.3,2.3)--(-0.3,1.9)--cycle;
\foreach \y in {-1.8,-1.3,-0.8,-0.3,0.2,0.7,1.2,1.7}{\draw (-0.3,\y)--(-0.55,\y-0.25);}
% Cuerpo del cono truncado 3D
\fill[gray!14] (0,1.5)--(6,0.5) arc (90:-90:0.22 and 0.5)--(0,-1.5) arc (-90:90:0.45 and 1.5)--cycle;
\draw[thick] (0,1.5)--(6,0.5);
\draw[thick] (0,-1.5)--(6,-0.5);
% Elipse base izquierda (3d)
\draw[thick,fill=gray!22] (0,0) ellipse (0.45 and 1.5);
% Elipse extremo derecho (d)
\draw[thick,fill=gray!32] (6,0) ellipse (0.22 and 0.5);
% Eje centroidal
\draw[dash dot,gray!80] (-0.6,0)--(6.6,0);
% Carga puntual P
\draw[->,very thick,red] (6,1.9)--(6,0.55) node[at start,above]{$P$};
% Cotas
\draw[<->] (-0.85,1.5)--(-0.85,-1.5) node[midway,left]{$3d$};
\draw[<->] (6.5,0.5)--(6.5,-0.5) node[midway,right]{$d$};
\draw[<->] (0,-2.4)--(6,-2.4) node[midway,below]{$L$};
\node at (3,2.5) {Viga troncocónica: diámetro $3d$ en el empotramiento y $d$ en el extremo libre};
\end{tikzpicture}
</script>

Figura 5: Enunciado del Problema 35: voladizo troncocónico de longitud $L$, con diámetro $3d$ en el empotramiento y $d$ en el extremo libre, y carga $P$ en el extremo libre.

**Paso 1: esquema y fuerzas internas.** Se coloca el eje $x$ desde el empotramiento y se corta la viga en la sección $x$ (Fig. 6a). El tramo libre tiene longitud $L-x$ y sobre él solo actúa $P$, aplicada en el extremo libre, a la distancia $L-x$ de la sección (Fig. 6b). El equilibrio de fuerzas y de momentos da:

$$V_x=P,\qquad M_x=P\,(L-x). \tag{35}$$

El momento es máximo en el empotramiento, $x=0$:

$$M_{max}=P\,L. \tag{36}$$

<script type="text/tikz">
\begin{tikzpicture}[>=stealth]
\node[anchor=west] at (-1,2.4) {\textbf{(a) Viga 3D y corte en la sección $x$}};
\fill[gray!12] (0,1.5)--(6,0.5) arc (90:-90:0.22 and 0.5)--(0,-1.5) arc (-90:90:0.45 and 1.5)--cycle;
\draw[thick] (0,1.5)--(6,0.5); \draw[thick] (0,-1.5)--(6,-0.5);
\draw[thick,fill=gray!22] (0,0) ellipse (0.45 and 1.5);
\draw[thick,fill=gray!30] (6,0) ellipse (0.22 and 0.5);
\draw[red,thick,dashed] (3.5,0) ellipse (0.31 and 0.92);
\node[red,below] at (3.5,-1.1) {sección $x$-$x$};
\draw[<->] (0,-2.0)--(3.5,-2.0) node[midway,below]{$x$};
\draw[<->] (3.5,-2.0)--(6,-2.0) node[midway,below]{$L-x$};
\draw[->,very thick,red] (6,1.8)--(6,0.55) node[at start,above]{$P$};
\node at (-0.85,0) {$3d$}; \node at (6.55,0) {$d$};
\begin{scope}[yshift=-5.5cm]
\node[anchor=west] at (-1,2.2) {\textbf{(b) Tramo libre en equilibrio}};
\fill[gray!12] (3.5,0.92)--(6,0.5) arc (90:-90:0.22 and 0.5)--(3.5,-0.92) arc (-90:90:0.31 and 0.92)--cycle;
\draw[thick] (3.5,0.92)--(6,0.5); \draw[thick] (3.5,-0.92)--(6,-0.5);
\draw[thick,fill=gray!25] (3.5,0) ellipse (0.31 and 0.92);
\draw[thick,fill=gray!32] (6,0) ellipse (0.22 and 0.5);
\draw[->,thick] (3.5,0)--(3.5,-1.5) node[below]{$V_x$};
\draw[->,thick] (3.0,0.6) arc (130:-130:0.7) node[left]{$M_x$};
\draw[->,very thick,red] (6,1.8)--(6,0.55) node[at start,above]{$P$};
\draw[<->] (3.5,-2.0)--(6,-2.0) node[midway,below]{$L-x$};
\node at (4.7,1.8) {$V_x=P,\ M_x=P(L-x)$};
\end{scope}
\begin{scope}[xshift=9.2cm,yshift=-2.8cm]
\node at (0,2.0) {\textbf{(c) Sección $x$-$x$}};
\draw[thick,fill=gray!18] (0,0) circle(1);
\draw[dash dot] (-1.2,0)--(1.2,0); \draw[dash dot] (0,-1.2)--(0,1.2);
\draw[<->] (-1,-1.35)--(1,-1.35) node[midway,below]{$d_x$};
\node at (0,-2.2) {$d_x=d\,(3-2x/L)$};
\end{scope}
\end{tikzpicture}
</script>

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

<script type="text/tikz">
\begin{tikzpicture}[>=stealth,x=6cm,y=40cm]
\draw[->] (0,0)--(1.05,0) node[right]{$\alpha=x/L$};
\draw[->] (0,0)--(0,0.09) node[above]{$\sigma'=\sigma/(32PL/\pi d^3)$};
\foreach \x in {0,0.2,0.4,0.6,0.8,1.0}{\draw (\x,0.0015)--(\x,-0.0015) node[below,font=\scriptsize,yshift=-2pt]{\x};}
\foreach \y in {0,0.02,0.04,0.06,0.08}{\draw (0.006,\y)--(-0.006,\y) node[left,font=\scriptsize]{\y};}
\draw[thick,blue] plot[smooth] coordinates {(0,0.0370)(0.125,0.0421)(0.25,0.0480)(0.375,0.0549)(0.5,0.0625)(0.625,0.0700)(0.75,0.0741)(0.875,0.0640)(0.9,0.0579)(1,0)};
\fill[red] (0.75,0.0741) circle(1.8pt); \node[red,font=\small,above] at (0.75,0.0745) {m\'aximo: $\alpha=\frac34$, $\sigma'=\frac{2}{27}$};
\fill (0,0.037) circle(1.8pt); \node[font=\small,right] at (0.02,0.031) {empotramiento: $\sigma'=\frac1{27}$};
\end{tikzpicture}
</script>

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

<script type="text/tikz">
\begin{tikzpicture}[>=stealth]
% Empotramiento 3D
\fill[gray!28] (-0.3,-2.1)--(0.4,-1.6)--(0.4,2.4)--(-0.3,1.9)--cycle;
\draw[thick] (-0.3,-2.1)--(0.4,-1.6)--(0.4,2.4)--(-0.3,1.9)--cycle;
\foreach \y in {-1.8,-1.3,-0.8,-0.3,0.2,0.7,1.2,1.7}{\draw (-0.3,\y)--(-0.55,\y-0.25);}
% Cara superior inclinada 3D
\fill[gray!20] (0,1.5)--(6,0.5)--(6.7,1.0)--(0.7,2.0)--cycle;
\draw[thick] (0,1.5)--(6,0.5)--(6.7,1.0)--(0.7,2.0)--cycle;
% Cara lateral derecha 3D
\fill[gray!34] (6,0.5)--(6.7,1.0)--(6.7,0.0)--(6,-0.5)--cycle;
\draw[thick] (6,0.5)--(6.7,1.0)--(6.7,0.0)--(6,-0.5)--cycle;
% Cara frontal
\fill[gray!10] (0,1.5)--(6,0.5)--(6,-0.5)--(0,-1.5)--cycle;
\draw[thick] (0,1.5)--(6,0.5)--(6,-0.5)--(0,-1.5)--cycle;
% Carga uniforme q sobre el plano superior
\draw[thick,blue] (0.35,2.7)--(6.35,2.7);
\foreach \x in {0.5,1.3,2.1,2.9,3.7,4.5,5.3,6.1}{
  \draw[->,blue] (\x,2.7)--(\x,{1.75-(\x-0.35)/6});
}
\node[blue] at (2.8,3.0) {$q$};
% Carga concentrada P en extremo libre
\draw[->,very thick,red] (6.35,3.3)--(6.35,0.8) node[at start,above]{$P=3qL$};
% Cotas
\draw[<->] (-0.85,1.5)--(-0.85,-1.5) node[midway,left]{$3h$};
\draw[<->] (7.0,1.0)--(7.0,0.0) node[midway,right]{$h$};
\draw[<->] (0,-2.3)--(6,-2.3) node[midway,below]{$L$};
\node at (3,-2.9) {Sección rectangular de ancho $b$ constante; altura $3h$ en el empotramiento y $h$ en el extremo libre};
\end{tikzpicture}
</script>

Figura 8: Enunciado del Problema 36: voladizo de sección rectangular, con altura $3h$ en el empotramiento y $h$ en el extremo libre, carga uniforme $q$ en toda la longitud $L$ y carga concentrada $P=3qL$ en el extremo libre.

**Paso 1: esquema y fuerzas internas.** Se corta la viga en la sección $x$ (Fig. 9). El tramo libre, de longitud $L-x$, soporta la carga uniforme $q$ sobre esa longitud (resultante $q(L-x)$, aplicada a $(L-x)/2$ de la sección) y la carga concentrada $3qL$ en el extremo, a la distancia $L-x$. Las fuerzas internas son:

$$V_x=q\,(L-x)+3qL=4qL-q\,x=qL\left(4-\frac{x}{L}\right), \tag{60}$$

$$M_x=3qL(L-x)+\frac12q\,(L-x)^2=qL^2\left[3\left(1-\frac{x}{L}\right)+\frac12\left(1-\frac{x}{L}\right)^2\right]. \tag{61}$$

En el empotramiento ($x=0$): $M_{max}=3{,}5\,qL^2$. En el extremo libre ($x=L$): $M=0$.

<script type="text/tikz">
\begin{tikzpicture}[>=stealth]
\node[anchor=west] at (-1,3.3) {\textbf{(a) Viga 3D, cargas y corte en $x$}};
\fill[gray!18] (0,1.5)--(6,0.5)--(6.6,0.9)--(0.6,1.9)--cycle;
\draw[thick] (0,1.5)--(6,0.5)--(6.6,0.9)--(0.6,1.9)--cycle;
\fill[gray!32] (6,0.5)--(6.6,0.9)--(6.6,-0.1)--(6,-0.5)--cycle;
\draw[thick] (6,0.5)--(6.6,0.9)--(6.6,-0.1)--(6,-0.5)--cycle;
\fill[gray!10] (0,1.5)--(6,0.5)--(6,-0.5)--(0,-1.5)--cycle;
\draw[thick] (0,1.5)--(6,0.5)--(6,-0.5)--(0,-1.5)--cycle;
\draw[thick,blue] (0.3,2.5)--(6.3,2.5);
\foreach \x in {0.6,1.5,2.4,3.3,4.2,5.1,6.0}{\draw[->,blue] (\x,2.5)--(\x,{1.7-(\x-0.3)/6});}
\node[blue] at (1.2,2.85) {$q$};
\draw[->,very thick,red] (6.3,3.1)--(6.3,0.75) node[at start,above]{$P=3qL$};
\draw[red,thick,dashed] (3.5,0.92)--(4.1,1.32)--(4.1,-0.52)--(3.5,-0.92)--cycle;
\draw[<->] (0,-2.0)--(3.5,-2.0) node[midway,below]{$x$};
\draw[<->] (3.5,-2.0)--(6,-2.0) node[midway,below]{$L-x$};
\begin{scope}[yshift=-6.2cm]
\node[anchor=west] at (-1,2.6) {\textbf{(b) Tramo libre en equilibrio}};
\fill[gray!18] (3.5,0.92)--(6,0.5)--(6.6,0.9)--(4.1,1.32)--cycle;
\draw[thick] (3.5,0.92)--(6,0.5)--(6.6,0.9)--(4.1,1.32)--cycle;
\fill[gray!32] (6,0.5)--(6.6,0.9)--(6.6,-0.1)--(6,-0.5)--cycle;
\draw[thick] (6,0.5)--(6.6,0.9)--(6.6,-0.1)--(6,-0.5)--cycle;
\fill[gray!10] (3.5,0.92)--(6,0.5)--(6,-0.5)--(3.5,-0.92)--cycle;
\draw[thick] (3.5,0.92)--(6,0.5)--(6,-0.5)--(3.5,-0.92)--cycle;
\draw[thick,blue] (3.8,1.8)--(6.3,1.8);
\foreach \x in {4.0,4.7,5.4,6.1}{\draw[->,blue] (\x,1.8)--(\x,1.1);}
\node[blue] at (4.9,2.1) {$q$};
\draw[->,very thick,red] (6.3,2.5)--(6.3,0.75) node[at start,above]{$3qL$};
\draw[->,thick] (3.5,0)--(3.5,-1.5) node[below]{$V_x$};
\draw[->,thick] (3.0,0.6) arc (130:-130:0.7) node[left]{$M_x$};
\draw[<->] (3.5,-2.0)--(6,-2.0) node[midway,below]{$L-x$};
\end{scope}
\begin{scope}[xshift=9.5cm,yshift=-3.2cm]
\node at (0,2.2) {\textbf{(c) Sección $x$-$x$}};
\draw[thick,fill=gray!18] (-0.6,-1)rectangle(0.6,1);
\draw[<->] (-0.9,-1)--(-0.9,1) node[midway,left]{$h_x$};
\draw[<->] (-0.6,-1.35)--(0.6,-1.35) node[midway,below]{$b$};
\node at (0,-2.2) {$h_x=h\,(3-2x/L)$};
\end{scope}
\end{tikzpicture}
</script>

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

<script type="text/tikz">
\begin{tikzpicture}[>=stealth,x=6cm,y=8cm]
\draw[->] (0,0)--(1.05,0) node[right]{$\alpha=x/L$};
\draw[->] (0,0)--(0,0.52) node[above]{$\sigma'=\sigma/(6qL^2/bh^2)$};
\foreach \x in {0,0.2,0.4,0.6,0.8,1.0}{\draw (\x,0.006)--(\x,-0.006) node[below,font=\scriptsize,yshift=-2pt]{\x};}
\foreach \y in {0,0.1,0.2,0.3,0.4,0.5}{\draw (0.006,\y)--(-0.006,\y) node[left,font=\scriptsize]{\y};}
\draw[thick,blue] plot[smooth] coordinates {(0,0.3889)(0.1,0.3960)(0.2,0.4024)(0.3,0.4071)(0.4,0.4091)(0.5,0.4063)(0.6,0.3951)(0.7,0.3691)(0.8,0.3163)(0.9,0.2118)(1,0)};
\fill[red] (0.4,0.4091) circle(1.8pt); \node[red,font=\small,above] at (0.4,0.415) {m\'aximo: $\alpha=\frac25$, $\sigma'=\frac9{22}$};
\fill (0,0.3889) circle(1.8pt); \node[font=\small,below right] at (0.02,0.36) {empotramiento: $\sigma'=\frac7{18}$};
\end{tikzpicture}
</script>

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

<script type="text/tikz">
\begin{tikzpicture}[>=stealth]
% Placa de empotramiento 3D
\fill[gray!28] (-0.3,-2.1)--(0.3,-1.7)--(0.3,2.3)--(-0.3,1.9)--cycle;
\draw[thick] (-0.3,-2.1)--(0.3,-1.7)--(0.3,2.3)--(-0.3,1.9)--cycle;
\foreach \y in {-1.8,-1.3,-0.8,-0.3,0.2,0.7,1.2,1.7}{\draw (-0.3,\y)--(-0.55,\y-0.25);}
% Cuerpo del cono truncado 3D
\fill[gray!14] (0,1.5)--(6,0.5) arc (90:-90:0.22 and 0.5)--(0,-1.5) arc (-90:90:0.45 and 1.5)--cycle;
\draw[thick] (0,1.5)--(6,0.5); \draw[thick] (0,-1.5)--(6,-0.5);
\draw[thick,fill=gray!22] (0,0) ellipse (0.45 and 1.5);
\draw[thick,fill=gray!32] (6,0) ellipse (0.22 and 0.5);
% Carga triangular superior
\fill[blue!12] (0,1.6)--(6,0.6)--(6,2.8)--cycle;
\draw[thick,blue] (0,1.6)--(6,2.8)--(6,0.6);
\foreach \x in {1,2,3,4,5,6}{\draw[->,thick,blue] (\x,{1.6+1.2*\x/6})--(\x,{1.58-\x/6});}
\node[blue] at (6.45,2.7) {$q$};
% Cotas
\draw[<->] (-0.85,1.5)--(-0.85,-1.5) node[midway,left]{$3d$};
\draw[<->] (6.8,0.5)--(6.8,-0.5) node[midway,right]{$d$};
\draw[<->] (0,-2.4)--(6,-2.4) node[midway,below]{$L$};
\node at (3,-3.0) {Viga troncocónica: diámetro $3d$ en el empotramiento y $d$ en el extremo libre};
\end{tikzpicture}
</script>

Figura 11: Enunciado del Problema 37: voladizo troncocónico de longitud $L$, con diámetro $3d$ en el empotramiento y $d$ en el extremo libre, y carga triangular creciente de 0 a $q$ hacia el extremo libre.

**Paso 1: esquema y fuerzas internas.** Se corta la viga en la sección $x$ (Fig. 12a). El tramo libre tiene longitud $L-x$ y sobre él actúa una carga trapezoidal cuya intensidad pasa de $q\,(x/L)$ en el corte a $q$ en el extremo libre (Fig. 12b). Descomponiendo el trapecio en un rectángulo y un triángulo, el equilibrio da:

$$V_x=\frac{q\,x\,(L-x)}{L}+\frac{q\,(L-x)^2}{2L}=\frac{qL}2\left[1-\left(\frac xL\right)^2\right], \tag{84}$$

$$M_x=\frac{q\,x\,(L-x)^2}{2L}+\frac{q\,(L-x)^3}{3L}=\frac{qL^2}6\left(1-\frac xL\right)^2\left(2+\frac xL\right). \tag{85}$$

El momento es máximo en el empotramiento, $x=0$: $M_{max}=qL^2/3$.

<script type="text/tikz">
\begin{tikzpicture}[>=stealth]
\node[anchor=west] at (-1,3.5) {\textbf{(a) Viga 3D, carga triangular y corte en $x$}};
\fill[gray!12] (0,1.5)--(6,0.5) arc (90:-90:0.22 and 0.5)--(0,-1.5) arc (-90:90:0.45 and 1.5)--cycle;
\draw[thick] (0,1.5)--(6,0.5); \draw[thick] (0,-1.5)--(6,-0.5);
\draw[thick,fill=gray!22] (0,0) ellipse (0.45 and 1.5);
\draw[thick,fill=gray!30] (6,0) ellipse (0.22 and 0.5);
\draw[thick,blue] (0,1.6)--(6,2.8);
\foreach \x in {1,2,3,4,5,6}{\draw[->,blue] (\x,{1.6+1.2*\x/6})--(\x,{1.58-\x/6});}
\node[blue] at (6.4,2.7) {$q$};
\draw[red,thick,dashed] (3.5,0) ellipse (0.31 and 0.92);
\draw[<->] (0,-2.0)--(3.5,-2.0) node[midway,below]{$x$};
\draw[<->] (3.5,-2.0)--(6,-2.0) node[midway,below]{$L-x$};
\begin{scope}[yshift=-6.2cm]
\node[anchor=west] at (-1,2.6) {\textbf{(b) Tramo libre en equilibrio}};
\fill[gray!12] (3.5,0.92)--(6,0.5) arc (90:-90:0.22 and 0.5)--(3.5,-0.92) arc (-90:90:0.31 and 0.92)--cycle;
\draw[thick] (3.5,0.92)--(6,0.5); \draw[thick] (3.5,-0.92)--(6,-0.5);
\draw[thick,fill=gray!25] (3.5,0) ellipse (0.31 and 0.92);
\draw[thick,fill=gray!32] (6,0) ellipse (0.22 and 0.5);
\fill[blue!12] (3.5,1.05)--(6,0.65)--(6,2.1)--(3.5,1.6)--cycle;
\draw[thick,blue] (3.5,1.6)--(6,2.1);
\foreach \x in {3.8,4.4,5.0,5.6}{\draw[->,blue] (\x,{1.6+0.2*(\x-3.5)})--(\x,{1.05-0.16*(\x-3.5)});}
\node[blue] at (6.35,2.0) {$q$};
\draw[->,thick] (3.5,0)--(3.5,-1.5) node[below]{$V_x$};
\draw[->,thick] (3.0,0.6) arc (130:-130:0.7) node[left]{$M_x$};
\draw[<->] (3.5,-2.0)--(6,-2.0) node[midway,below]{$L-x$};
\end{scope}
\begin{scope}[xshift=9.5cm,yshift=-3.2cm]
\node at (0,2.2) {\textbf{(c) Sección $x$-$x$}};
\draw[thick,fill=gray!18] (0,0) circle(1);
\draw[<->] (-1,-1.35)--(1,-1.35) node[midway,below]{$d_x$};
\node at (0,-2.2) {$d_x=d\,(3-2x/L)$};
\end{scope}
\end{tikzpicture}
</script>

Figura 12: Problema 37: (a) viga, coordenadas y corte en la sección $x$; (b) tramo libre en equilibrio con $V_x$ y $M_x$; (c) sección transversal $x$–$x$.

**Paso 2: variación de la sección.** El diámetro varía linealmente de $3d$ a $d$:

$$d_x=3d-\frac{2d}{L}x=d\left(3-\frac{2x}{L}\right). \tag{86}$$

$$A_x=\frac\pi4d^2\left(3-\frac{2x}L\right)^2,\qquad I_x=\frac\pi{64}d^4\left(3-\frac{2x}L\right)^4. \tag{87}$$

**Paso 3: cálculo del esfuerzo.** Sustituyendo en (31) con $y=d_x/2$ y $\alpha=x/L$ (Tabla 6 y Fig. 13):

$$\sigma_x=\frac{32\,qL^2}{\pi d^3}\cdot\frac{(1-x/L)^2(2+x/L)}{6\,(3-2x/L)^3}\ \Rightarrow\ \sigma'(\alpha)=\frac{\sigma_x}{32qL^2/(\pi d^3)}=\frac{(1-\alpha)^2(2+\alpha)}{6\,(3-2\alpha)^3},\quad0\le\alpha\le1. \tag{88}$$

**Tabla 6:** Problema 37: perfil de esfuerzos $\sigma'(\alpha)$

| $\alpha$ | 0 | 0,20 | 1/3 | 0,50 | 0,75 | 1,00 |
|---|---|---|---|---|---|---|
| $\sigma'$ | 0,01235 | 0,01335 | 0,01361 | 0,01302 | 0,00849 | 0 |

<script type="text/tikz">
\begin{tikzpicture}[>=stealth,x=6cm,y=250cm]
\draw[->] (0,0)--(1.05,0) node[right]{$\alpha=x/L$};
\draw[->] (0,0)--(0,0.0175) node[above]{$\sigma'=\sigma/(32qL^2/\pi d^3)$};
\foreach \x in {0,0.2,0.4,0.6,0.8,1.0}{\draw (\x,0.0002)--(\x,-0.0002) node[below,font=\scriptsize,yshift=-2pt]{\x};}
\foreach \y in {0,0.004,0.008,0.012,0.016}{\draw (0.006,\y)--(-0.006,\y) node[left,font=\scriptsize]{\y};}
\draw[thick,blue] plot[smooth] coordinates {(0,0.01235)(0.1,0.01291)(0.2,0.01335)(0.3,0.01359)(0.3333,0.01361)(0.4,0.01352)(0.5,0.01302)(0.6,0.01189)(0.7,0.00989)(0.75,0.00849)(0.8,0.00680)(0.9,0.0028)(1,0)};
\fill[red] (0.3333,0.01361) circle(1.8pt); \node[red,font=\small,above] at (0.45,0.0141) {m\'aximo: $\alpha=\frac13$, $\sigma'=\frac2{147}$};
\fill (0,0.01235) circle(1.8pt); \node[font=\small,below right] at (0.02,0.0108) {empotramiento: $\sigma'=\frac1{81}$};
\end{tikzpicture}
</script>

Figura 13: Problema 37: perfil de esfuerzos $\sigma'(\alpha)$.

**Paso 4: sección del esfuerzo máximo.** Derivando (88) por la regla del cociente se obtiene un máximo en $\alpha=1/3$, donde $\sigma'(1/3)=2/147$:

$$\frac{d\sigma'}{d\alpha}=\frac{-3(1-\alpha^2)\cdot6(3-2\alpha)^3-(1-\alpha)^2(2+\alpha)(-36)(3-2\alpha)^2}{36\,(3-2\alpha)^6}=\frac{(1-\alpha)(1-3\alpha)}{2\,(3-2\alpha)^4}=0\ \Rightarrow\ \alpha=\frac13\quad\left(x=\frac L3\right). \tag{89}$$

$$\sigma_{max}=\frac{32\,qL^2}{\pi d^3}\cdot\frac2{147}=\frac{64\,qL^2}{147\,\pi d^3}\approx0{,}1386\,\frac{qL^2}{d^3}. \tag{90}$$

**Paso 5: cálculo del giro.** Sustituyendo (85) y (87) en (32) con $u=x/L$ y $w=3-2u$:

$$\theta=\frac{32\,qL^3}{3E\pi d^4}\int_0^1\frac{(1-u)^2(2+u)}{(3-2u)^4}\,du=\frac{32\,qL^3}{48\,E\pi d^4}\int_1^3\left(-\frac1w+\frac9{w^2}-\frac{15}{w^3}+\frac7{w^4}\right)dw=\left(\frac{256}{243}-\frac23\ln3\right)\frac{qL^3}{E\pi d^4}\approx0{,}1022\,\frac{qL^3}{Ed^4}\ \text{rad}. \tag{91}$$

**Paso 6: cálculo de la deflexión.** Aplicando (33) con el brazo $L-x=L(1-u)$ y $w=3-2u$:

$$\delta=\frac{32\,qL^4}{3E\pi d^4}\int_0^1\frac{(1-u)^3(2+u)}{(3-2u)^4}\,du=\frac{32\,qL^4}{96\,E\pi d^4}\int_1^3\left(-1+\frac{10}w-\frac{24}{w^2}+\frac{22}{w^3}-\frac7{w^4}\right)dw=\left(\frac{10}3\ln3-\frac{848}{243}\right)\frac{qL^4}{E\pi d^4}\approx0{,}05486\,\frac{qL^4}{Ed^4}. \tag{92}$$

**Paso 7: comparación con la viga de sección constante ($D = 3d$).**

$$\sigma_{ref}=\frac{32\,qL^2}{81\,\pi d^3},\qquad\delta_{ref}=\frac{11\,qL^4}{120\,EI_{ref}}=\frac{88}{1215}\frac{qL^4}{E\pi d^4},\qquad\theta_{ref}=\frac{qL^3}{8\,EI_{ref}}=\frac8{81}\frac{qL^3}{E\pi d^4}. \tag{93}$$

$$\frac{\sigma_{max}}{\sigma_{ref}}=\frac{54}{49}\approx1{,}10,\qquad\frac{\delta_{max}}{\delta_{ref}}=\frac{2025}{44}\ln3-\frac{530}{11}\approx2{,}38,\qquad\frac\theta{\theta_{ref}}=\frac{32}3-\frac{27}4\ln3\approx3{,}25. \tag{94}$$

## 6. Problema 38: viga simplemente apoyada de altura variable con carga uniforme

**Enunciado.** Determine en cuáles secciones transversales de las vigas se desarrollarán los esfuerzos normales máximos, y cuántas veces $\sigma_{max}$, $|f|_{max}$ y $|\theta|_{max}$ son mayores que en vigas similares de sección transversal constante (máxima). Además, calcule la máxima deflexión de la viga y el giro máximo.

**Datos.** Viga simplemente apoyada de luz $L$ y sección rectangular de ancho $b$ constante, cuya altura crece linealmente de $h$ en los apoyos a $2h$ en el centro del claro ($x=L/2$). Carga uniforme $q$ en toda la longitud. Por simetría, se analiza el tramo izquierdo $0\le x\le L/2$.

<script type="text/tikz">
\begin{tikzpicture}[>=stealth]
% Cara superior en dos tramos 3D
\fill[gray!20] (0,0.5)--(3,1.0)--(3.6,1.4)--(0.6,0.9)--cycle;
\draw[thick] (0,0.5)--(3,1.0)--(3.6,1.4)--(0.6,0.9)--cycle;
\fill[gray!26] (3,1.0)--(6,0.5)--(6.6,0.9)--(3.6,1.4)--cycle;
\draw[thick] (3,1.0)--(6,0.5)--(6.6,0.9)--(3.6,1.4)--cycle;
% Cara lateral derecha 3D
\fill[gray!34] (6,0.5)--(6.6,0.9)--(6.6,-0.1)--(6,-0.5)--cycle;
\draw[thick] (6,0.5)--(6.6,0.9)--(6.6,-0.1)--(6,-0.5)--cycle;
% Cara frontal
\fill[gray!10] (0,0.5)--(3,1.0)--(6,0.5)--(6,-0.5)--(3,-1.0)--(0,-0.5)--cycle;
\draw[thick] (0,0.5)--(3,1.0)--(6,0.5)--(6,-0.5)--(3,-1.0)--(0,-0.5)--cycle;
\draw[dash dot,gray!80] (-0.3,0)--(6.3,0);
% Carga uniforme q
\draw[thick,blue] (0.3,2.2)--(6.3,2.2);
\foreach \x in {0.5,1.2,1.9,2.6,3.3,4.0,4.7,5.4,6.1}{\draw[->,blue] (\x,2.2)--(\x,1.35);}
\node[blue] at (3.3,2.55) {$q$};
% Apoyos
\draw[thick,fill=gray!30] (0,-0.5)--(-0.3,-1.05)--(0.3,-1.05)--cycle;
\draw[thick,fill=gray!30] (6,-0.5)--(5.7,-1.05)--(6.3,-1.05)--cycle;
\draw[thick] (5.6,-1.15)--(6.4,-1.15);
% Cotas
\draw[<->] (-0.65,0.5)--(-0.65,-0.5) node[midway,left]{$h$};
\draw[<->] (3.3,1.0)--(3.3,-1.0) node[midway,right]{$2h$};
\draw[<->] (0,-1.6)--(6,-1.6) node[midway,below]{$L$};
\node at (3,-2.3) {Viga simétrica rectangular de ancho $b$ constante; altura $h$ en los apoyos y $2h$ en el centro};
\end{tikzpicture}
</script>

Figura 14: Enunciado del Problema 38: viga simplemente apoyada de sección rectangular y ancho $b$ constante, con altura $h$ en los apoyos y $2h$ en el centro del claro, bajo carga uniforme $q$.

**Paso 1: esquema y fuerzas internas.** Por simetría, las reacciones verticales en los apoyos valen $R_A=R_B=qL/2$ (Fig. 15a). Cortando en $x\in[0,L/2]$ y equilibrando el segmento izquierdo (Fig. 15b):

$$V_x=\frac{qL}2-q\,x=\frac{qL}2\left(1-\frac{2x}L\right),\qquad M_x=\frac{qL}2x-\frac{q\,x^2}2=\frac{qL^2}2\,\frac xL\left(1-\frac xL\right). \tag{95}$$

En el centro del claro ($x=L/2$), el momento flector es máximo con valor $M_{max}=qL^2/8$.

<script type="text/tikz">
\begin{tikzpicture}[>=stealth]
\node[anchor=west] at (-1,2.8) {\textbf{(a) Viga simétrica 3D y corte en $x$}};
\fill[gray!18] (0,0.5)--(3,1.0)--(6,0.5)--(6.5,0.85)--(3.5,1.35)--(0.5,0.85)--cycle;
\draw[thick] (0,0.5)--(3,1.0)--(6,0.5)--(6.5,0.85)--(3.5,1.35)--(0.5,0.85)--cycle;
\fill[gray!10] (0,0.5)--(3,1.0)--(6,0.5)--(6,-0.5)--(3,-1.0)--(0,-0.5)--cycle;
\draw[thick] (0,0.5)--(3,1.0)--(6,0.5)--(6,-0.5)--(3,-1.0)--(0,-0.5)--cycle;
\draw[thick,blue] (0.25,2.0)--(6.25,2.0);
\foreach \x in {0.5,1.3,2.1,2.9,3.7,4.5,5.3,6.1}{\draw[->,blue] (\x,2.0)--(\x,1.25);}
\node[blue] at (0.8,2.3) {$q$};
\draw[thick] (0,-0.5)--(-0.3,-1.05)--(0.3,-1.05)--cycle; \draw[thick] (6,-0.5)--(5.7,-1.05)--(6.3,-1.05)--cycle;
\draw[->,red,thick] (0,-1.9)--(0,-1.1) node[at start,below]{$qL/2$};
\draw[->,red,thick] (6,-1.9)--(6,-1.1) node[at start,below]{$qL/2$};
\draw[red,thick,dashed] (1.8,0.8)--(2.3,1.15)--(2.3,-0.45)--(1.8,-0.8)--cycle;
\draw[<->] (0,-2.8)--(1.8,-2.8) node[midway,below]{$x$};
\draw[<->] (3,-2.5)--(6,-2.5) node[midway,below]{$L/2$};
\begin{scope}[yshift=-6.8cm]
\node[anchor=west] at (-1,2.3) {\textbf{(b) Tramo izquierdo en equilibrio}};
\fill[gray!18] (0,0.5)--(1.8,0.8)--(2.3,1.15)--(0.5,0.85)--cycle;
\draw[thick] (0,0.5)--(1.8,0.8)--(2.3,1.15)--(0.5,0.85)--cycle;
\fill[gray!32] (1.8,0.8)--(2.3,1.15)--(2.3,-0.45)--(1.8,-0.8)--cycle;
\draw[thick] (1.8,0.8)--(2.3,1.15)--(2.3,-0.45)--(1.8,-0.8)--cycle;
\fill[gray!10] (0,0.5)--(1.8,0.8)--(1.8,-0.8)--(0,-0.5)--cycle;
\draw[thick] (0,0.5)--(1.8,0.8)--(1.8,-0.8)--(0,-0.5)--cycle;
\draw[thick,blue] (0.25,1.6)--(2.05,1.6);
\foreach \x in {0.4,1.0,1.6}{\draw[->,blue] (\x,1.6)--(\x,0.95);}
\node[blue] at (1.0,1.95) {$q$};
\draw[->,red,thick] (0,-1.6)--(0,-0.55) node[at start,below]{$qL/2$};
\draw[->,thick] (1.8,0)--(1.8,1.3) node[above]{$V_x$};
\draw[->,thick] (2.4,0.6) arc (50:-230:0.7) node[right]{$M_x$};
\draw[<->] (0,-2.1)--(1.8,-2.1) node[midway,below]{$x$};
\end{scope}
\begin{scope}[xshift=9.5cm,yshift=-3.6cm]
\node at (0,2.2) {\textbf{(c) Sección $x$-$x$}};
\draw[thick,fill=gray!18] (-0.6,-1)rectangle(0.6,1);
\draw[<->] (-0.9,-1)--(-0.9,1) node[midway,left]{$h_x$};
\draw[<->] (-0.6,-1.35)--(0.6,-1.35) node[midway,below]{$b$};
\node at (0,-2.2) {$h_x=h\,(1+2x/L)$};
\end{scope}
\end{tikzpicture}
</script>

Figura 15: Problema 38: (a) viga simétrica y corte en el tramo izquierdo; (b) tramo izquierdo en equilibrio con $V_x$ y $M_x$; (c) sección rectangular $x$–$x$.

**Paso 2: variación del peralte ($0\le x\le L/2$).** La altura aumenta linealmente de $h$ en $x=0$ a $2h$ en $x=L/2$:

$$h_x=h+\frac{2h-h}{L/2}x=h\left(1+\frac{2x}L\right),\qquad I_x=\frac1{12}b\,h_x^3=\frac{bh^3}{12}\left(1+\frac{2x}L\right)^3. \tag{96}$$

**Paso 3: cálculo del esfuerzo normal.** Con $c=h_x/2$ y $\alpha=x/L$ (Tabla 7 y Fig. 16):

$$\sigma_x=\frac{6\,M_x}{b\,h_x^2}=\frac{6\,qL^2}{b\,h^2}\cdot\frac{(x/L)(1-x/L)}{2\,(1+2x/L)^2}\ \Rightarrow\ \sigma'(\alpha)=\frac{\sigma_x}{6qL^2/(bh^2)}=\frac{\alpha(1-\alpha)}{2\,(1+2\alpha)^2},\quad0\le\alpha\le\frac12. \tag{97}$$

**Tabla 7:** Problema 38: perfil simétrico de esfuerzos $\sigma'(\alpha)$

| $\alpha$ | 0 | 0,10 | 0,25 | 0,40 | 0,50 | 0,75 | 1,00 |
|---|---|---|---|---|---|---|---|
| $\sigma'$ | 0 | 0,03125 | 0,04167 | 0,03704 | 0,03125 | 0,04167 | 0 |

**Paso 4: secciones del esfuerzo máximo.** Derivando (97) en $[0,1/2]$ se obtiene $\alpha=1/4$, y por simetría el máximo ocurre en $x=L/4$ y $x=3L/4$, donde $\sigma'=1/24$:

$$\frac{d\sigma'}{d\alpha}=\frac{(1-2\alpha)\cdot2(1+2\alpha)^2-(\alpha-\alpha^2)\cdot8(1+2\alpha)}{4\,(1+2\alpha)^4}=\frac{1-4\alpha}{2\,(1+2\alpha)^3}=0\ \Rightarrow\ \alpha=\frac14. \tag{98}$$

$$\sigma_{max}=\frac{6\,qL^2}{b\,h^2}\cdot\frac1{24}=\frac{qL^2}{4\,b\,h^2}=0{,}2500\,\frac{qL^2}{bh^2}. \tag{99}$$

<script type="text/tikz">
\begin{tikzpicture}[>=stealth,x=6cm,y=80cm]
\draw[->] (0,0)--(1.05,0) node[right]{$\alpha=x/L$};
\draw[->] (0,0)--(0,0.055) node[above]{$\sigma'=\sigma/(6qL^2/bh^2)$};
\foreach \x in {0,0.2,0.4,0.6,0.8,1.0}{\draw (\x,0.0007)--(\x,-0.0007) node[below,font=\scriptsize,yshift=-2pt]{\x};}
\foreach \y in {0,0.01,0.02,0.03,0.04,0.05}{\draw (0.006,\y)--(-0.006,\y) node[left,font=\scriptsize]{\y};}
\draw[thick,blue] plot[smooth] coordinates {(0,0)(0.05,0.01963)(0.1,0.03125)(0.15,0.03772)(0.2,0.04082)(0.25,0.04167)(0.3,0.04102)(0.35,0.03936)(0.4,0.03704)(0.45,0.03428)(0.5,0.03125)};
\draw[thick,blue] plot[smooth] coordinates {(0.5,0.03125)(0.55,0.03428)(0.6,0.03704)(0.65,0.03936)(0.7,0.04102)(0.75,0.04167)(0.8,0.04082)(0.85,0.03772)(0.9,0.03125)(0.95,0.01963)(1,0)};
\fill[red] (0.25,0.04167) circle(1.8pt); \node[red,font=\scriptsize,above left] at (0.25,0.0422) {m\'ax: $\alpha=\frac14$, $\sigma'=\frac1{24}$};
\fill[red] (0.75,0.04167) circle(1.8pt); \node[red,font=\scriptsize,above right] at (0.75,0.0422) {m\'ax: $\alpha=\frac34$, $\sigma'=\frac1{24}$};
\fill (0.5,0.03125) circle(1.8pt); \node[font=\scriptsize,below] at (0.5,0.0295) {centro: $\sigma'=\frac1{32}$};
\end{tikzpicture}
</script>

Figura 16: Problema 38: perfil simétrico de esfuerzos $\sigma'(\alpha)$. Los máximos están en $\alpha=1/4$ y $\alpha=3/4$ ($\sigma'=1/24$).

**Paso 5: cálculo del giro.** Aplicando (34) con $u=x/L$ y $w=1+2u$ ($du=dw/2$, límites $w=1$ a $w=2$):

$$\theta_{max}=\frac{6\,qL^3}{Ebh^3}\int_0^{1/2}\frac{u(1-u)}{(1+2u)^3}\,du=\frac{6\,qL^3}{8\,Ebh^3}\int_1^2\left(-\frac1w+\frac4{w^2}-\frac3{w^3}\right)dw=\left(\frac{21}{32}-\frac34\ln2\right)\frac{qL^3}{Ebh^3}\approx0{,}1364\,\frac{qL^3}{Ebh^3}\ \text{rad}. \tag{100}$$

**Paso 6: cálculo de la deflexión.** Aplicando (34) con el brazo $x=Lu$ y $w=1+2u$:

$$\delta_{max}=\frac{6\,qL^4}{Ebh^3}\int_0^{1/2}\frac{u^2(1-u)}{(1+2u)^3}\,du=\frac{6\,qL^4}{16\,Ebh^3}\int_1^2\left(-1+\frac5w-\frac7{w^2}+\frac3{w^3}\right)dw=\left(\frac{15}8\ln2-\frac{81}{64}\right)\frac{qL^4}{Ebh^3}\approx0{,}03403\,\frac{qL^4}{Ebh^3}. \tag{101}$$

**Paso 7: comparación con la viga de sección constante ($b\times2h$, $I_{ref}=2bh^3/3$).**

$$\sigma_{ref}=\frac3{16}\frac{qL^2}{bh^2},\qquad\delta_{ref}=\frac5{256}\frac{qL^4}{Ebh^3},\qquad\theta_{ref}=\frac1{16}\frac{qL^3}{Ebh^3}. \tag{102}$$

$$\frac{\sigma_{max}}{\sigma_{ref}}=\frac43\approx1{,}33,\qquad\frac{\delta_{max}}{\delta_{ref}}=96\ln2-\frac{324}5\approx1{,}74,\qquad\frac{\theta_{max}}{\theta_{ref}}=\frac{21}2-12\ln2\approx2{,}18. \tag{103}$$

## 7. Problema 39: viga simplemente apoyada troncocónica con carga puntual

**Enunciado.** Determine en cuáles secciones transversales de las vigas se desarrollarán los esfuerzos normales máximos, y cuántas veces $\sigma_{max}$, $|f|_{max}$ y $|\theta|_{max}$ son mayores que en vigas similares de sección transversal constante (máxima). Además, calcule la máxima deflexión de la viga y el giro máximo.

**Datos.** Viga simplemente apoyada de sección circular maciza de longitud $L$, con diámetro $d$ en los apoyos y $2d$ en el centro del claro ($x=L/2$). Carga puntual $P$ en el centro del claro. Módulo $E$ constante.

<script type="text/tikz">
\begin{tikzpicture}[>=stealth]
% Tramo izquierdo conico 3D
\fill[gray!14] (0,0.5)--(3,1.0) arc (90:-90:0.32 and 1.0)--(0,-0.5) arc (-90:90:0.20 and 0.5)--cycle;
% Tramo derecho conico 3D
\fill[gray!20] (3,1.0)--(6,0.5) arc (90:-90:0.20 and 0.5)--(3,-1.0) arc (-90:90:0.32 and 1.0)--cycle;
\draw[thick] (0,0.5)--(3,1.0)--(6,0.5);
\draw[thick] (0,-0.5)--(3,-1.0)--(6,-0.5);
% Elipses de seccion
\draw[thick,fill=gray!24] (0,0) ellipse (0.20 and 0.5);
\draw[dashed,gray!85] (3,0) ellipse (0.32 and 1.0);
\draw[thick,fill=gray!32] (6,0) ellipse (0.20 and 0.5);
\draw[dash dot,gray!80] (-0.4,0)--(6.4,0);
% Carga puntual P
\draw[->,very thick,red] (3,2.3)--(3,1.05) node[at start,above]{$P$};
% Apoyos
\draw[thick,fill=gray!30] (0,-0.5)--(-0.3,-1.05)--(0.3,-1.05)--cycle;
\draw[thick,fill=gray!30] (6,-0.5)--(5.7,-1.05)--(6.3,-1.05)--cycle;
\draw[thick] (5.6,-1.15)--(6.4,-1.15);
% Cotas
\draw[<->] (-0.65,0.5)--(-0.65,-0.5) node[midway,left]{$d$};
\draw[<->] (3.45,1.0)--(3.45,-1.0) node[midway,right]{$2d$};
\draw[<->] (0,-1.6)--(6,-1.6) node[midway,below]{$L$};
\node at (3,-2.3) {Viga simétrica circular: diámetro $d$ en los apoyos y $2d$ en el centro del claro};
\end{tikzpicture}
</script>

Figura 17: Enunciado del Problema 39: viga simplemente apoyada troncocónica simétrica de longitud $L$, con diámetro $d$ en los apoyos y $2d$ en el centro del claro, y carga puntual $P$ en el centro.

**Paso 1: esquema y fuerzas internas.** Por simetría, las reacciones valen $R_A=R_B=P/2$ (Fig. 18a). En el tramo izquierdo $0\le x\le L/2$ (Fig. 18b):

$$V_x=\frac P2,\qquad M_x=\frac P2x=\frac{PL}2\left(\frac xL\right),\qquad M_{max}=\frac{PL}4. \tag{104}$$

<script type="text/tikz">
\begin{tikzpicture}[>=stealth]
\node[anchor=west] at (-1,2.8) {\textbf{(a) Viga simétrica 3D y corte en $x$}};
\fill[gray!14] (0,0.5)--(3,1.0)--(6,0.5) arc (90:-90:0.20 and 0.5)--(3,-1.0)--(0,-0.5) arc (-90:90:0.20 and 0.5)--cycle;
\draw[thick] (0,0.5)--(3,1.0)--(6,0.5); \draw[thick] (0,-0.5)--(3,-1.0)--(6,-0.5);
\draw[thick,fill=gray!24] (0,0) ellipse (0.20 and 0.5);
\draw[thick,fill=gray!32] (6,0) ellipse (0.20 and 0.5);
\draw[->,very thick,red] (3,2.1)--(3,1.05) node[at start,above]{$P$};
\draw[thick] (0,-0.5)--(-0.3,-1.05)--(0.3,-1.05)--cycle; \draw[thick] (6,-0.5)--(5.7,-1.05)--(6.3,-1.05)--cycle;
\draw[->,red,thick] (0,-1.9)--(0,-1.1) node[at start,below]{$P/2$};
\draw[->,red,thick] (6,-1.9)--(6,-1.1) node[at start,below]{$P/2$};
\draw[red,thick,dashed] (1.8,0) ellipse (0.27 and 0.8);
\draw[<->] (0,-2.8)--(1.8,-2.8) node[midway,below]{$x$};
\draw[<->] (0,-3.5)--(6,-3.5) node[midway,below]{$L$};
\begin{scope}[yshift=-7.2cm]
\node[anchor=west] at (-1,2.0) {\textbf{(b) Tramo izquierdo en equilibrio}};
\fill[gray!14] (0,0.5)--(1.8,0.8) arc (90:-90:0.27 and 0.8)--(0,-0.5) arc (-90:90:0.20 and 0.5)--cycle;
\draw[thick] (0,0.5)--(1.8,0.8); \draw[thick] (0,-0.5)--(1.8,-0.8);
\draw[thick,fill=gray!24] (0,0) ellipse (0.20 and 0.5);
\draw[thick,fill=gray!32] (1.8,0) ellipse (0.27 and 0.8);
\draw[->,red,thick] (0,-1.6)--(0,-0.55) node[at start,below]{$P/2$};
\draw[->,thick] (1.8,0)--(1.8,1.3) node[above]{$V_x$};
\draw[->,thick] (2.4,0.6) arc (50:-230:0.7) node[right]{$M_x$};
\draw[<->] (0,-2.1)--(1.8,-2.1) node[midway,below]{$x$};
\end{scope}
\begin{scope}[xshift=9.5cm,yshift=-3.8cm]
\node at (0,2.2) {\textbf{(c) Sección $x$-$x$}};
\draw[thick,fill=gray!18] (0,0) circle(1);
\draw[<->] (-1,-1.35)--(1,-1.35) node[midway,below]{$d_x$};
\node at (0,-2.2) {$d_x=d\,(1+2x/L)$};
\end{scope}
\end{tikzpicture}
</script>

Figura 18: Problema 39: (a) viga simétrica y corte en el tramo izquierdo; (b) tramo izquierdo en equilibrio con $V_x$ y $M_x$; (c) sección transversal $x$–$x$.

**Paso 2: variación de la sección ($0\le x\le L/2$).** El diámetro crece linealmente desde $d$ en $x=0$ hasta $2d$ en $x=L/2$:

$$d_x=d+\frac{2d-d}{L/2}x=d\left(1+\frac{2x}L\right),\qquad I_x=\frac\pi{64}d^4\left(1+\frac{2x}L\right)^4. \tag{105}$$

**Paso 3: cálculo del esfuerzo.** Sustituyendo en (31) con $c=d_x/2$ y $\alpha=x/L$ (Tabla 8 y Fig. 19):

$$\sigma_x=\frac{32\,M_x}{\pi d_x^3}=\frac{32\,PL}{\pi d^3}\cdot\frac{x/L}{2\,(1+2x/L)^3}\ \Rightarrow\ \sigma'(\alpha)=\frac{\sigma_x}{32PL/(\pi d^3)}=\frac{\alpha}{2\,(1+2\alpha)^3},\quad0\le\alpha\le\frac12. \tag{106}$$

**Tabla 8:** Problema 39: perfil simétrico de esfuerzos $\sigma'(\alpha)$

| $\alpha$ | 0 | 0,10 | 0,25 | 0,40 | 0,50 | 0,75 | 1,00 |
|---|---|---|---|---|---|---|---|
| $\sigma'$ | 0 | 0,02894 | 0,03704 | 0,03429 | 0,03125 | 0,03704 | 0 |

**Paso 4: secciones del esfuerzo máximo.** Derivando (106) en $[0,1/2]$ se obtiene $\alpha=1/4$, y por simetría el máximo actúa en $x=L/4$ y $x=3L/4$, donde $\sigma'=1/27$:

$$\frac{d\sigma'}{d\alpha}=\frac{2(1+2\alpha)^3-12\alpha(1+2\alpha)^2}{4\,(1+2\alpha)^6}=\frac{1-4\alpha}{2\,(1+2\alpha)^4}=0\ \Rightarrow\ \alpha=\frac14. \tag{107}$$

$$\sigma_{max}=\frac{32\,PL}{\pi d^3}\cdot\frac1{27}=\frac{32\,PL}{27\,\pi d^3}\approx0{,}3773\,\frac{PL}{d^3}. \tag{108}$$

<script type="text/tikz">
\begin{tikzpicture}[>=stealth,x=6cm,y=90cm]
\draw[->] (0,0)--(1.05,0) node[right]{$\alpha=x/L$};
\draw[->] (0,0)--(0,0.05) node[above]{$\sigma'=\sigma/(32PL/\pi d^3)$};
\foreach \x in {0,0.2,0.4,0.6,0.8,1.0}{\draw (\x,0.0006)--(\x,-0.0006) node[below,font=\scriptsize,yshift=-2pt]{\x};}
\foreach \y in {0,0.015,0.030,0.045}{\draw (0.006,\y)--(-0.006,\y) node[left,font=\scriptsize]{\y};}
\draw[thick,blue] plot[smooth] coordinates {(0,0)(0.05,0.01878)(0.1,0.02894)(0.15,0.03414)(0.2,0.03644)(0.25,0.03704)(0.3,0.03662)(0.35,0.03562)(0.4,0.03430)(0.45,0.03280)(0.5,0.03125)};
\draw[thick,blue] plot[smooth] coordinates {(0.5,0.03125)(0.55,0.03280)(0.6,0.03430)(0.65,0.03562)(0.7,0.03662)(0.75,0.03704)(0.8,0.03644)(0.85,0.03414)(0.9,0.02894)(0.95,0.01878)(1,0)};
\fill[red] (0.25,0.03704) circle(1.8pt); \node[red,font=\scriptsize,above left] at (0.25,0.0376) {m\'ax: $\alpha=\frac14$, $\sigma'=\frac1{27}$};
\fill[red] (0.75,0.03704) circle(1.8pt); \node[red,font=\scriptsize,above right] at (0.75,0.0376) {m\'ax: $\alpha=\frac34$, $\sigma'=\frac1{27}$};
\fill (0.5,0.03125) circle(1.8pt); \node[font=\scriptsize,below] at (0.5,0.0295) {centro: $\sigma'=\frac1{32}$};
\end{tikzpicture}
</script>

Figura 19: Problema 39: perfil simétrico de esfuerzos $\sigma'(\alpha)$. Los máximos están en $\alpha=1/4$ y $\alpha=3/4$ ($\sigma'=1/27$).

**Paso 5: cálculo del giro.** Aplicando (34) con $u=x/L$ y $w=1+2u$:

$$\theta_{max}=\frac{32\,PL^2}{E\pi d^4}\int_0^{1/2}\frac{u}{(1+2u)^4}\,du=\frac{32\,PL^2}{4\,E\pi d^4}\int_1^2\left(w^{-3}-w^{-4}\right)dw=\frac23\frac{PL^2}{E\pi d^4}\approx0{,}2122\,\frac{PL^2}{Ed^4}\ \text{rad}. \tag{109}$$

**Paso 6: cálculo de la deflexión.** Aplicando (34) con el brazo $x=Lu$ y $w=1+2u$:

$$\delta_{max}=\frac{32\,PL^3}{E\pi d^4}\int_0^{1/2}\frac{u^2}{(1+2u)^4}\,du=\frac{32\,PL^3}{8\,E\pi d^4}\int_1^2\left(w^{-2}-2w^{-3}+w^{-4}\right)dw=\frac16\frac{PL^3}{E\pi d^4}\approx0{,}05305\,\frac{PL^3}{Ed^4}. \tag{110}$$

**Paso 7: comparación con la viga de sección constante ($D = 2d$, $I_{ref}=\pi d^4/4$).**

$$\sigma_{ref}=\frac{PL}{\pi d^3},\qquad\delta_{ref}=\frac1{12}\frac{PL^3}{E\pi d^4},\qquad\theta_{ref}=\frac14\frac{PL^2}{E\pi d^4}. \tag{111}$$

$$\frac{\sigma_{max}}{\sigma_{ref}}=\frac{32}{27}\approx1{,}19,\qquad\frac{\delta_{max}}{\delta_{ref}}=\frac{1/6}{1/12}=2{,}00,\qquad\frac{\theta_{max}}{\theta_{ref}}=\frac{2/3}{1/4}=\frac83\approx2{,}67. \tag{112}$$

## 8. Verificación, errores frecuentes y resumen comparativo (Problemas 35 a 39)

**Verificaciones realizadas**

1. **Integración numérica directa:** Los resultados analíticos coinciden hasta la sexta cifra con la cuadratura numérica: $160/81=1{,}975309$ y $64/81=0{,}790123$ (P35); $2{,}157293$ y $1{,}041150$ (P36); $0{,}321090$ y $0{,}172329$ en unidades de $qL^3/(E\pi d^4)$ y $qL^4/(E\pi d^4)$ (P37); $0{,}136390$ y $0{,}034026$ en unidades de $qL^3/(Ebh^3)$ y $qL^4/(Ebh^3)$ (P38); y $2/3$ y $1/6$ en unidades de $PL^2/(E\pi d^4)$ y $PL^3/(E\pi d^4)$ (P39).
2. **Prueba de la sección máxima:** En la sección donde la viga variable alcanza su dimensión máxima ($\alpha=0$ en voladizos, $\alpha=1/2$ en vigas apoyadas), $\sigma'(\alpha)$ reproduce exactamente $\sigma_{ref}$.
3. **Consistencia dimensional:** Todas las expresiones de $\theta$ son adimensionales (radianes) y todas las de $\delta$ tienen dimensión de longitud.

> **Errores frecuentes a evitar.** (a) **Perder un exponente:** en sección circular $I \propto d_x^4$ y $S \propto d_x^3$; en sección rectangular $I \propto h_x^3$ y $S \propto h_x^2$. (b) **Usar un brazo equivocado en la deflexión:** en voladizos con origen en el empotramiento el brazo hasta el extremo libre es $L-x$, mientras que en vigas apoyadas simétricas integradas en $[0, L/2]$ el brazo desde el apoyo es $x$.

**Tabla 9:** Resumen comparativo de los Problemas 35 a 39

| Problema | Magnitud | Valor exacto / decimal | Razón respecto a viga constante |
|---|---|---|---|
| **35** | Sección de $\sigma_{max}$ | $x=\dfrac{3L}{4}$ | – |
| **35** | $\sigma_{max}$ | $\dfrac{64\,PL}{27\pi d^3} \approx 0{,}7545\,\dfrac{PL}{d^3}$ | $2{,}00$ |
| **35** | $\delta_{max}$ | $\dfrac{64}{81}\dfrac{PL^3}{E\pi d^4} \approx 0{,}2515\,\dfrac{PL^3}{Ed^4}$ | $3{,}00$ |
| **35** | $\theta$ | $\dfrac{160}{81}\dfrac{PL^2}{E\pi d^4} \approx 0{,}6287\,\dfrac{PL^2}{Ed^4}$ | $5{,}00$ |
| **36** | Sección de $\sigma_{max}$ | $x=0{,}4L$ | – |
| **36** | $\sigma_{max}$ | $\dfrac{27\,qL^2}{11\,bh^2} \approx 2{,}455\,\dfrac{qL^2}{bh^2}$ | $1{,}05$ |
| **36** | $\delta_{max}$ | $\left(\dfrac{27}{8}\ln3-\dfrac{8}{3}\right)\dfrac{qL^4}{Ebh^3} \approx 1{,}041\,\dfrac{qL^4}{Ebh^3}$ | $2{,}08$ |
| **36** | $\theta$ | $\left(\dfrac{3}{4}\ln3+\dfrac{4}{3}\right)\dfrac{qL^3}{Ebh^3} \approx 2{,}157\,\dfrac{qL^3}{Ebh^3}$ | $2{,}91$ |
| **37** | Sección de $\sigma_{max}$ | $x=\dfrac{L}{3}$ | – |
| **37** | $\sigma_{max}$ | $\dfrac{64\,qL^2}{147\,\pi d^3} \approx 0{,}1386\,\dfrac{qL^2}{d^3}$ | $1{,}10$ |
| **37** | $\delta_{max}$ | $\left(\dfrac{10}{3}\ln3-\dfrac{848}{243}\right)\dfrac{qL^4}{E\pi d^4} \approx 0{,}05486\,\dfrac{qL^4}{Ed^4}$ | $2{,}38$ |
| **37** | $\theta$ | $\left(\dfrac{256}{243}-\dfrac{2}{3}\ln3\right)\dfrac{qL^3}{E\pi d^4} \approx 0{,}1022\,\dfrac{qL^3}{Ed^4}$ | $3{,}25$ |
| **38** | Secciones de $\sigma_{max}$ | $x=\dfrac{L}{4},\ \dfrac{3L}{4}$ | – |
| **38** | $\sigma_{max}$ | $\dfrac{qL^2}{4\,bh^2} = 0{,}2500\,\dfrac{qL^2}{bh^2}$ | $1{,}33$ |
| **38** | $\delta_{max}$ | $\left(\dfrac{15}{8}\ln2-\dfrac{81}{64}\right)\dfrac{qL^4}{Ebh^3} \approx 0{,}03403\,\dfrac{qL^4}{Ebh^3}$ | $1{,}74$ |
| **38** | $\theta_{max}$ | $\left(\dfrac{21}{32}-\dfrac{3}{4}\ln2\right)\dfrac{qL^3}{Ebh^3} \approx 0{,}1364\,\dfrac{qL^3}{Ebh^3}$ | $2{,}18$ |
| **39** | Secciones de $\sigma_{max}$ | $x=\dfrac{L}{4},\ \dfrac{3L}{4}$ | – |
| **39** | $\sigma_{max}$ | $\dfrac{32\,PL}{27\,\pi d^3} \approx 0{,}3773\,\dfrac{PL}{d^3}$ | $1{,}19$ |
| **39** | $\delta_{max}$ | $\dfrac{PL^3}{6E\pi d^4} \approx 0{,}05305\,\dfrac{PL^3}{Ed^4}$ | $2{,}00$ |
| **39** | $\theta_{max}$ | $\dfrac{2\,PL^2}{3E\pi d^4} \approx 0{,}2122\,\dfrac{PL^2}{Ed^4}$ | $2{,}67$ |