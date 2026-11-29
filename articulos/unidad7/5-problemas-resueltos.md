## 5 Problemas resueltos

### 5.1 Ejemplo: viga simplemente apoyada con carga triangular

Calcular la deflexión máxima de la viga de sección variablemente continua mostrada en la Fig. 4, que está sometida a la acción de una carga que varía linealmente desde $q_1$ hasta $q_2$. Considere los siguientes valores: $q_1=0$, $q_2=20$ kN/m, $h_1=0{,}20$ m, $h_2=0{,}5$ m, $L=5$ m, $E=200$ GPa.

<script type="text/tikz">
\begin{tikzpicture}[>=stealth]
% (a)
\node[anchor=west] at (-0.5,3.4) {(a)};
\draw[thick] (0,0)--(8,0)--(8,-1.25)--(0,-0.5)--cycle;
\draw[thick] (0,0.2)--(0,0.7);
\draw[thick,fill=gray!15] (0,0.2)--(8,0.2)--(8,2.2)--cycle;
\foreach \x in {1,2,3,4,5,6,7,8}{\draw[->] (\x,{0.2+2*\x/8})--(\x,0.02);}
\node at (-0.35,0.45){$q_1$}; \node at (8.4,2.0){$q_2$};
\draw[thick] (0,-0.5)--(-0.3,-1.1)--(0.3,-1.1)--cycle;
\draw[thick] (8,-1.25)--(7.7,-1.85)--(8.3,-1.85)--cycle;
\draw[<->] (-0.9,0)--(-0.9,-0.5) node[midway,left]{$h_1$};
\draw[<->] (9.0,0)--(9.0,-1.25) node[midway,right]{$h_2$};
\draw[<->] (0,-2.4)--(8,-2.4) node[midway,below]{$L$};
% (b)
\begin{scope}[yshift=-6cm]
\node[anchor=west] at (-0.5,1.2) {(b)};
\draw[thick] (0,0)--(8,0)--(8,-1.25)--(0,-0.5)--cycle;
\foreach \i in {1,...,7}{\draw[gray] (\i,0)--(\i,{-0.5-0.75*\i/8});}
\draw[<->] (0,0.4)--(0.8,0.4) node[midway,above]{$\Delta x$};
\foreach \i in {1,...,9}{\node[font=\scriptsize] at ({0.9*\i-0.4+\i*0.0},0.4) {};}
\node at (4,0.75) {$\Delta x\ \ \Delta x\ \ \Delta x\ \ \cdots\ \ \Delta x$ (40 tramos)};
\draw[<->] (-0.9,0)--(-0.9,-0.5) node[midway,left]{$h_1$};
\draw[<->] (9.0,0)--(9.0,-1.25) node[midway,right]{$h_2$};
\draw[<->] (0,-1.9)--(8,-1.9) node[midway,below]{$L$};
\end{scope}
\end{tikzpicture}
</script>

Figura 4: Viga del ejemplo: (a) viga con la carga triangular; (b) discretización en tramos de longitud $\Delta x$.

**Solución.** La viga se divide en 40 tramos de $\Delta x=0{,}125$ m y se aplican las ecuaciones (13)–(16) y la corrección del giro inicial, con $q(x)=4x$ kN/m, $h(x)=0{,}20+0{,}06\,x$ m e $I(x)=bh^3/12$. La tabla completa se muestra en la Tabla 11 del Apéndice A. Los diagramas de carga, cortante, momento flector, momento reducido, giro y deflexión se muestran en las Figs. 5, 6 y 7.

**Resultados obtenidos.** De la tabla: $V_0=16{,}6719$ kN; momento máximo $M=32{,}0742$ kN·m en $x=2{,}875$ m (donde $V$ cambia de signo); giro en el apoyo izquierdo $\theta(0)=-4{,}058\mathrm{E}{-07}$; giro en el apoyo derecho $\theta(L)=+2{,}697\mathrm{E}{-07}$; deflexión máxima $|w|=5{,}045\mathrm{E}{-07}$ en $x=2{,}25$ m, donde el giro se anula (interpolando, $x\approx2{,}21$ m).

> **Nota. Sobre unidades.** $M/EI=5{,}593\mathrm{E}{-08}$ en $x=0{,}125$ m solo se obtiene con $M$ en kN·m y $EI$ en N·m² ($E=200\mathrm{E}9$ Pa): las columnas $M/EI$, $\theta'$, $w'$, $\theta$ y $w$ de la tabla están en unidades mixtas y deben multiplicarse por $10^3$ para expresarse en rad y m. Con unidades coherentes, la deflexión máxima es $5{,}045\mathrm{E}{-04}$ m $=0{,}505$ mm (Tabla 3).
>
> El ancho $b=0{,}25$ m no figura en el enunciado; se dedujo de $I(0)=1{,}667\times10^{-4}$ m⁴ de la tabla.

<script type="text/tikz">
\begin{tikzpicture}[>=stealth,x=1.3cm,y=0.16cm]
% Carga
\draw[->] (0,0)--(5.4,0) node[right]{$x$ (m)};
\draw[->] (0,0)--(0,22) node[above]{Carga $q$ (kN/m)};
\foreach \x in {0,1,2,3,4,5}{\draw (\x,0.4)--(\x,-0.4) node[below,font=\scriptsize]{\x};}
\foreach \y in {0,5,10,15,20}{\draw (0.05,\y)--(-0.05,\y) node[left,font=\scriptsize]{\y};}
\draw[thick,blue] (0,0)--(5,20); \node[blue] at (1.5,17) {Carga};
% Cortante
\begin{scope}[xshift=8.2cm,y=0.1cm]
\draw[->] (0,0)--(5.4,0) node[right]{$x$ (m)};
\draw[->] (0,-38)--(0,22) node[above]{Cortante $V$ (kN)};
\foreach \x in {0,1,2,3,4,5}{\draw (\x,1)--(\x,-1) node[above,font=\scriptsize,yshift=8pt]{\x};}
\foreach \y in {-20,0}{\draw (0.05,\y)--(-0.05,\y) node[left,font=\scriptsize]{\y};}
\draw[thick,blue] plot[smooth] coordinates {(0,16.67)(0.5,16.17)(1,14.67)(1.5,12.17)(2,8.67)(2.5,4.17)(3,-1.33)(3.5,-7.83)(4,-15.33)(4.5,-23.83)(5,-33.33)};
\node[blue] at (1.2,-18) {Cortante};
\end{scope}
\end{tikzpicture}
</script>

Figura 5: Diagrama de cargas y diagrama de fuerzas cortantes.

**Tabla 3:** Resultados del ejemplo

| Magnitud | Valor de la tabla | Con unidades coherentes | Unidad |
|---|---|---|---|
| $V_0$ | 16,6719 | 16,6719 | kN |
| $M_{max}$ | 32,0742 | 32,0742 | kN·m |
| $\theta(0)$ | −4,058E−07 | −4,058E−04 | rad |
| $\theta(L)$ | +2,697E−07 | +2,697E−04 | rad |
| $\lvert w\rvert_{max}$ ($n=40$) | 5,045E−07 | 5,045E−04 (0,505 mm) | m |

<script type="text/tikz">
\begin{tikzpicture}[>=stealth,x=1.3cm,y=0.12cm]
\draw[->] (0,0)--(5.4,0) node[right]{$x$ (m)};
\draw[->] (0,0)--(0,36) node[above]{Momento $M$ (kN$\cdot$m)};
\foreach \x in {0,1,2,3,4,5}{\draw (\x,0.5)--(\x,-0.5) node[below,font=\scriptsize]{\x};}
\foreach \y in {0,10,20,30}{\draw (0.05,\y)--(-0.05,\y) node[left,font=\scriptsize]{\y};}
\draw[thick,blue] plot[smooth] coordinates {(0,0)(0.5,8.25)(1,16)(1.5,22.75)(2,28)(2.5,31.25)(3,32)(3.5,29.75)(4,24)(4.5,14.25)(5,0)};
\node[blue] at (2.5,35) {Momento flector};
\begin{scope}[xshift=8.2cm,y=1.4cm]
\draw[->] (0,0)--(5.4,0) node[right]{$x$ (m)};
\draw[->] (0,0)--(0,2.7) node[above]{$M/EI\ (\times10^{-7})$};
\foreach \x in {0,1,2,3,4,5}{\draw (\x,0.04)--(\x,-0.04) node[below,font=\scriptsize]{\x};}
\foreach \y in {0,1,2}{\draw (0.05,\y)--(-0.05,\y) node[left,font=\scriptsize]{\y,0};}
\draw[thick,blue] plot[smooth] coordinates {(0,0)(0.125,0.5593)(0.5,1.627)(1,2.185)(1.375,2.255)(1.5,2.239)(2,2.051)(2.5,1.749)(3,1.400)(3.5,1.036)(4,0.6762)(4.5,0.3294)(5,0)};
\node[blue] at (3.3,2.5) {Momento reducido};
\end{scope}
\end{tikzpicture}
</script>

Figura 6: Diagrama de momentos flectores y de momentos reducidos (unidades de la tabla).

<script type="text/tikz">
\begin{tikzpicture}[>=stealth,x=1.3cm,y=0.9cm]
\draw[->] (0,-4.5)--(5.4,-4.5) node[right]{$x$ (m)};
\draw[->] (0,-4.5)--(0,3.4) node[above]{Giro $\theta\ (\times10^{-7})$};
\foreach \x in {0,1,2,3,4,5}{\draw (\x,-4.5)--(\x,-4.6) node[below,font=\scriptsize]{\x};}
\foreach \y in {-4,-2,0,2}{\draw (0.05,\y)--(-0.05,\y) node[left,font=\scriptsize]{\y};}
\draw[gray] (0,0)--(5.4,0);
\draw[thick,blue] plot[smooth] coordinates {(0,-4.058)(0.5,-3.591)(1,-2.611)(1.5,-1.492)(2,-0.413)(2.21,0)(2.5,0.5399)(3,1.328)(3.5,1.937)(4,2.365)(4.5,2.616)(5,2.697)};
\node[blue] at (3.5,-1.5) {Giro};
\begin{scope}[xshift=8.2cm]
\draw[->] (0,-5.5)--(5.4,-5.5) node[right]{$x$ (m)};
\draw[->] (0,-5.5)--(0,1) node[above]{Deflexi\'on $w\ (\times10^{-7})$};
\foreach \x in {0,1,2,3,4,5}{\draw (\x,-5.5)--(\x,-5.6) node[below,font=\scriptsize]{\x};}
\foreach \y in {-4,-2,0}{\draw (0.05,\y)--(-0.05,\y) node[left,font=\scriptsize]{\y};}
\draw[gray] (0,0)--(5.4,0);
\draw[thick,blue] plot[smooth] coordinates {(0,0)(0.5,-1.944)(1,-3.505)(1.5,-4.532)(2,-5.004)(2.25,-5.045)(2.5,-4.966)(3,-4.493)(3.5,-3.669)(4,-2.587)(4.5,-1.335)(5,0)};
\node[blue] at (3.8,-1.0) {Deflexi\'on};
\end{scope}
\end{tikzpicture}
</script>

Figura 7: Diagrama de giros y de deflexiones (unidades de la tabla).

**Una fila calculada a mano**

> **Nota.** Para comprobar el método se repite la fila $x=0{,}125$ m de la tabla ($\Delta x=0{,}125$ m; $q=0{,}5$ kN/m; $V_0=16{,}6719$ kN). Primero el cortante y el momento, con (13) y (14):

$$V_1=16{,}6719-0{,}5\,(0{,}5+0)(0{,}125)=16{,}6406\ \text{kN}$$

$$M_1=0+0{,}5\,(16{,}6406+16{,}6719)(0{,}125)=2{,}0820\ \text{kN·m}$$

Luego la altura y la inercia en $x_1$:

$$h(x_1)=0{,}20+0{,}06\,(0{,}125)=0{,}2075\ \text{m};\qquad I(x_1)=\frac{0{,}25\,(0{,}2075)^3}{12}=1{,}861\times10^{-4}\ \text{m}^4$$

El momento reducido, con $EI=200\times10^9\times1{,}861\times10^{-4}=3{,}722\times10^{7}$ N·m² (en las unidades de la tabla, con $M$ en kN·m):

$$\left(\frac{M}{EI}\right)_1=\frac{2{,}0820}{3{,}722\times10^{7}}=5{,}593\times10^{-8}$$

Como en el punto 0 el momento es nulo, $(M/EI)_0=0$ y los valores provisionales de giro y deflexión, con (15) y (16) y $\theta'_0=w'_0=0$, son

$$\theta'_1=0+0{,}5\,(5{,}593\times10^{-8}+0)(0{,}125)=3{,}496\times10^{-9}$$

$$w'_1=0+0{,}5\,(3{,}496\times10^{-9}+0)(0{,}125)=2{,}185\times10^{-10}$$

Para el giro inicial se necesita la deflexión provisional en el apoyo derecho, $w'(L)=2{,}029\times10^{-6}$ (última fila de la tabla), de modo que $b=w'(L)/L=2{,}029\times10^{-6}/5=4{,}058\times10^{-7}$ y $\theta_0=-b$. Los valores corregidos son

$$\theta_1=\theta'_1-b=3{,}496\times10^{-9}-4{,}058\times10^{-7}=-4{,}023\times10^{-7}$$

$$w_1=w'_1-b\,x_1=2{,}185\times10^{-10}-4{,}058\times10^{-7}(0{,}125)=-5{,}050\times10^{-8}$$

Cada valor coincide con la fila correspondiente de la Tabla 11.

**Observaciones**

> **Nota.** El máximo de $M/EI$ no coincide con el máximo de $M$. En la tabla, $M/EI$ alcanza su mayor valor ($\approx2{,}255\mathrm{E}{-07}$) hacia $x\approx1{,}375$ m, mientras que $M$ es máximo en $x=2{,}875$ m: en esa zona la sección es más delgada y la curvatura crece. Ese es el efecto físico central de una sección variable. Por otra parte, el valor de $V_0$ de la tabla (16,6719 kN) difiere 0,03 % del analítico $q_2L/6=16{,}6667$ kN; la diferencia es error de discretización del trapecio, que decrece como $\Delta x^2$ [3].

### 5.2 Problemas de sección variable: marco de cálculo (Problemas 35 a 39)

En los cinco problemas que siguen se resuelven vigas de sección variable en forma cerrada: tres voladizos (una viga troncocónica con carga concentrada en el extremo libre, Problema 35; una viga rectangular de altura variable con carga uniforme y carga concentrada, Problema 36; y una viga troncocónica con carga triangular creciente hacia el extremo libre, Problema 37) y dos vigas simplemente apoyadas simétricas (una viga rectangular de altura variable con carga uniforme, Problema 38; y una viga troncocónica con carga concentrada en el centro del claro, Problema 39). En todos se pide:

1. determinar en qué secciones transversales se desarrollan los esfuerzos normales máximos;
2. establecer cuántas veces son mayores $\sigma_{max}$, $|f|_{max}$ y $|\theta|_{max}$ que en vigas similares de sección transversal constante (la máxima);
3. calcular la máxima deflexión de la viga y el giro máximo (en el extremo libre, en los voladizos; en los apoyos, en las vigas simplemente apoyadas).

A diferencia del ejemplo anterior, aquí las integrales se resuelven en forma cerrada, con un cambio de variable adimensional.

**Notación y convenciones**

El eje $x$ se mide desde el empotramiento (Problemas 35, 36 y 37) o desde el apoyo izquierdo (Problemas 38 y 39) hacia la derecha; $L$ es la longitud de la viga (denotada $l$ en los enunciados). La coordenada adimensional es $\alpha=x/L$, con $0\le\alpha\le1$; en las integrales se usa la misma cantidad con el nombre $u=x/L$, de modo que $du=dx/L$. Se trabaja con magnitudes (valores absolutos): como las cargas actúan hacia abajo, la deflexión y el giro máximos tienen el sentido de la deformación producida por las cargas. Para no confundir la letra $d$ del diámetro (Problemas 35, 37 y 39) con el diferencial, este último se escribe $dx$.

**Tabla 4:** Símbolos principales

| Símbolo | Significado |
|---|---|
| $V_x$, $M_x$ | Fuerza cortante y momento flector en la sección $x$ |
| $d_x$, $h_x$ | Diámetro (P35, P37, P39) o altura (P36, P38) de la sección en $x$ |
| $A_x$, $I_x$ | Área y momento de inercia de la sección en $x$ |
| $\sigma_x$ | Esfuerzo normal máximo (fibra extrema) en la sección $x$ |
| $\sigma'$ | Esfuerzo adimensional (normalizado con una constante) |
| $\theta$, $\delta$ | Giro y deflexión máximos (extremo libre en voladizos; apoyos y centro del claro en vigas apoyadas) |
| $E$ | Módulo de elasticidad (constante) |

**Fuerzas internas: método de las secciones**

Se corta la viga en la sección $x$ y se estudia el tramo libre, el que contiene al extremo libre (longitud $L-x$), en los voladizos; en las vigas simplemente apoyadas simétricas se estudia el tramo izquierdo de longitud $x$. Ese tramo debe estar en equilibrio, de modo que en la cara cortada actúan una fuerza cortante $V_x$ y un momento $M_x$ que equilibran las cargas aplicadas sobre él:

$$V_x=\sum F_y,\qquad M_x=\sum M. \tag{30}$$

El momento de una carga respecto a la sección es la carga multiplicada por su brazo, que es la distancia de su punto de aplicación a la sección.

**Esfuerzo normal por flexión**

En una sección de inercia $I_x$, el esfuerzo normal en una fibra a la distancia $y$ del eje neutro es $\sigma=M_xy/I_x$. Es máximo en la fibra más alejada, $y=c$:

$$\sigma_x=\frac{M_x\,c}{I_x}. \tag{31}$$

Para una sección circular de diámetro $D$: $c=D/2$ e $I=\pi D^4/64$. Para una sección rectangular de ancho $b$ y altura $h$: $c=h/2$ e $I=bh^3/12$.

**Giro y deflexión máximos**

Un elemento de viga de longitud $dx$ gira un ángulo $d\theta=\dfrac{M}{EI}dx$. En un voladizo, como el giro en el empotramiento es nulo, el giro del extremo libre es la suma de todos los giros elementales:

$$\theta=\int_0^L\frac{M}{EI}\,dx. \tag{32}$$

Cada giro elemental desplaza además el extremo libre en una cantidad igual a $d\theta$ por la distancia que hay desde ese elemento hasta el extremo, que es $L-x$ (segundo teorema del área de momentos con la tangente horizontal en el empotramiento [2]):

$$\delta=\int_0^L(L-x)\frac{M}{EI}\,dx. \tag{33}$$

El brazo es $L-x$ y no $x$. Una comprobación inmediata: en un voladizo prismático con carga $P$ en el extremo, $M=P(L-x)$ e $I$ constante, la ecuación (33) da $\int_0^L P(L-x)^2/(EI)\,dx=PL^3/(3EI)$, que es el valor conocido; con $x$ como brazo se obtendría la mitad, $PL^3/(6EI)$.

Como $M$ tiene siempre el mismo signo, el giro crece sin cambiar de signo desde el empotramiento; por eso la deflexión máxima de un voladizo está en el extremo libre.

En una viga simplemente apoyada simétrica respecto a $x=L/2$ (Problemas 38 y 39), la tangente en el centro del claro es horizontal ($\theta(L/2)=0$), por lo que el giro máximo en los apoyos y la flecha máxima en el centro se obtienen integrando sobre $[0,L/2]$, con brazo $x$ desde el apoyo izquierdo:

$$\theta_{max}=\int_0^{L/2}\frac{M}{EI}\,dx,\qquad \delta_{max}=\int_0^{L/2}x\,\frac{M}{EI}\,dx. \tag{34}$$

**Viga de referencia**

La comparación que piden los enunciados se hace con la viga similar de sección constante igual a la máxima, con las mismas cargas y la misma longitud: la sección del empotramiento en los voladizos ($3d$ en el Problema 35, $3h$ en el Problema 36, $3d$ en el Problema 37) y la sección del centro del claro en las vigas apoyadas ($b\times2h$ en el Problema 38, $2d$ en el Problema 39). Por construcción, el esfuerzo de la viga variable en esa sección coincide con el de la viga de referencia, lo cual sirve de comprobación (sección 5.8).

**Secuencia de trabajo**

En todos los problemas se sigue el mismo orden: (1) esquema de la viga, sistema de coordenadas y corte en la sección $x$; (2) fuerzas internas $V_x$ y $M_x$; (3) variación de la sección ($d_x$ o $h_x$) y cálculo de $A_x$ e $I_x$; (4) cálculo del esfuerzo $\sigma_x$ y normalización $\sigma'$ con $\alpha=x/L$; (5) derivada de $\sigma'$ para hallar la sección del esfuerzo máximo; (6) cálculo del giro $\theta$ con el cambio de variable $u=x/L$; (7) cálculo de la deflexión $\delta$; (8) comparación con la viga de sección constante.

### 5.3 Problema 35: viga troncocónica

**Enunciado.** Determine en cuáles secciones transversales de las vigas se desarrollarán los esfuerzos normales máximos, y cuántas veces $\sigma_{max}$, $|f|_{max}$ y $|\theta|_{max}$ son mayores que en vigas similares de sección transversal constante (máxima). Además, calcule la máxima deflexión de la viga y el giro en el extremo libre.

**Datos.** Voladizo de sección circular, con diámetro $3d$ en $x=0$ y $d$ en $x=L$, que varía de forma lineal. Carga concentrada $P$ en el extremo libre. El módulo $E$ es constante.

<script type="text/tikz">
\begin{tikzpicture}[>=stealth]
\draw[thick] (0,1.5)--(6,0.5)--(6,-0.5)--(0,-1.5)--cycle;
\draw[thick] (0,2)--(0,-2);
\foreach \y in {-1.8,-1.5,...,1.8}{\draw (0,\y)--(-0.25,\y-0.25);}
\draw[<->] (-0.7,1.5)--(-0.7,-1.5) node[midway,left]{$3d$};
\draw[<->] (6.5,0.5)--(6.5,-0.5) node[midway,right]{$d$};
\draw[->,very thick,red] (6,1.8)--(6,0.55) node[at start,above]{$P$};
\draw[<->] (0,-2.3)--(6,-2.3) node[midway,below]{$L$};
\draw[dash dot] (-0.3,0)--(6.5,0);
\node at (3,2.4) {secci\'on circular: di\'ametro $3d$ en el empotramiento y $d$ en el extremo libre};
\end{tikzpicture}
</script>

Figura 8: Enunciado del Problema 35: voladizo troncocónico de longitud $L$, con diámetro $3d$ en el empotramiento y $d$ en el extremo libre, y carga $P$ en el extremo libre.

**Paso 1: esquema y fuerzas internas.** Se coloca el eje $x$ desde el empotramiento y se corta la viga en la sección $x$ (Fig. 9a). El tramo libre tiene longitud $L-x$ y sobre él solo actúa $P$, aplicada en el extremo libre, a la distancia $L-x$ de la sección (Fig. 9b). El equilibrio de fuerzas y de momentos da

$$V_x=P,\qquad M_x=P\,(L-x). \tag{35}$$

El momento es máximo en el empotramiento, $x=0$:

$$M_{max}=P\,L. \tag{36}$$

<script type="text/tikz">
\begin{tikzpicture}[>=stealth]
% (a)
\node[anchor=west] at (-1,2.4) {(a) Viga y sistema de coordenadas};
\draw[thick] (0,1.5)--(6,0.5)--(6,-0.5)--(0,-1.5)--cycle;
\foreach \y in {-1.8,-1.5,...,1.8}{\draw (0,\y)--(-0.25,\y-0.25);}
\draw[red,dashed] (3.5,1.9)--(3.5,-1.9) node[below]{secci\'on $x$-$x$};
\draw[<->] (0,-2.3)--(3.5,-2.3) node[midway,below]{$x$};
\draw[<->] (3.5,-2.3)--(6,-2.3) node[midway,below]{$L-x$};
\draw[->,very thick,red] (6,1.8)--(6,0.55) node[at start,above]{$P$};
\node at (-0.9,0) {$3d$}; \node at (6.5,0) {$d$};
\node[font=\small] at (3,1.9) {$M_{max}=PL$ (en el empotramiento)};
% (b)
\begin{scope}[yshift=-6cm]
\node[anchor=west] at (-1,2.4) {(b) Tramo libre en equilibrio};
\draw[thick] (3.5,0.92)--(6,0.5)--(6,-0.5)--(3.5,-0.92)--cycle;
\draw[->,thick] (3.5,0)--(3.5,-1.4) node[below]{$V_x$};
\draw[->,thick] (3.0,0.6) arc (130:-130:0.7) node[left]{$M_x$};
\draw[->,very thick,red] (6,1.8)--(6,0.55) node[at start,above]{$P$};
\draw[<->] (3.5,-2.0)--(6,-2.0) node[midway,below]{$L-x$};
\node at (4.7,1.9) {$V_x=P,\ M_x=P(L-x)$};
\end{scope}
% (c)
\begin{scope}[xshift=9cm,yshift=-3cm]
\node at (0,2.1) {(c) Secci\'on $x$-$x$};
\draw[thick,fill=gray!15] (0,0) circle(1);
\draw[<->] (-1,-1.3)--(1,-1.3) node[midway,below]{$d_x$};
\node at (0,-2.2) {$d_x=d\,(3-2x/L)$};
\end{scope}
\end{tikzpicture}
</script>

Figura 9: Problema 35: (a) viga, coordenadas y corte en la sección $x$; (b) tramo libre en equilibrio con $V_x$ y $M_x$; (c) sección transversal $x$–$x$.

**Paso 2: variación de la sección.** El diámetro varía linealmente de $3d$ a $d$ a lo largo de $L$, es decir, disminuye $2d$ en la longitud $L$:

$$d_x=3d-\frac{2d}{L}x=d\left(3-\frac{2x}{L}\right). \tag{37}$$

Comprobación: en $x=0$ da $3d$ y en $x=L$ da $d$. El área y el momento de inercia de la sección circular de diámetro $d_x$ son

$$A_x=\frac{\pi}{4}d_x^2=\frac{\pi}{4}d^2\left(3-\frac{2x}{L}\right)^2, \tag{38}$$

$$I_x=\frac{\pi}{64}d_x^4=\frac{\pi}{64}d^4\left(3-\frac{2x}{L}\right)^4. \tag{39}$$

Obsérvese el exponente 4 de $I_x$: el momento de inercia depende de la cuarta potencia del diámetro.

**Paso 3: cálculo del esfuerzo.** La fibra extrema está a $y=d_x/2=\dfrac{d}{2}\left(3-\dfrac{2x}{L}\right)$. Entonces

$$\sigma=\frac{M\,y}{I}=\frac{M_x\,\dfrac{d}{2}\left(3-\dfrac{2x}{L}\right)}{\dfrac{\pi}{64}d^4\left(3-\dfrac{2x}{L}\right)^4}. \tag{40}$$

Se agrupan las constantes y las potencias de $(3-2x/L)$:

- constantes: $\dfrac{d}{2}\cdot\dfrac{64}{\pi d^4}=\dfrac{32}{\pi d^3}$;
- potencias: $\left(3-\dfrac{2x}{L}\right)^{1-4}=\left(3-\dfrac{2x}{L}\right)^{-3}$.

Por tanto

$$\sigma=\frac{32\,M_x}{\pi d^3\left(3-\dfrac{2x}{L}\right)^3}=\frac{32\,P\,(L-x)}{\pi d^3\left(3-\dfrac{2x}{L}\right)^3}. \tag{41}$$

Se extrae $L$ del numerador, $L-x=L(1-x/L)$:

$$\sigma_x=\frac{32\,PL}{\pi d^3}\cdot\frac{1-\dfrac{x}{L}}{\left(3-\dfrac{2x}{L}\right)^3}. \tag{42}$$

Con $\alpha=x/L$ se define el esfuerzo adimensional, dividiendo entre la constante $32PL/(\pi d^3)$:

$$\sigma'=\frac{\sigma_x}{\dfrac{32PL}{\pi d^3}}=\frac{1-\alpha}{(3-2\alpha)^3},\qquad 0\le\alpha\le1. \tag{43}$$

La Tabla 5 y la Fig. 10 muestran el perfil de esfuerzos. En el empotramiento ($\alpha=0$) vale $1/27$, y en el extremo libre ($\alpha=1$) vale 0.

**Tabla 5:** Problema 35: perfil de esfuerzos $\sigma'(\alpha)$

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

Figura 10: Problema 35: perfil de esfuerzos $\sigma'(\alpha)$. El esfuerzo crece desde el empotramiento, alcanza su máximo en $\alpha=3/4$ y cae a cero en el extremo libre.

**Paso 4: sección del esfuerzo máximo.** El perfil no es monótono: el momento disminuye con $x$ (factor $1-\alpha$), pero la sección se adelgaza y su módulo resistente disminuye aún más rápido. Para hallar el máximo se deriva (43) con la regla del producto:

$$\frac{d\sigma'}{d\alpha}=-(3-2\alpha)^{-3}+(1-\alpha)(-3)(3-2\alpha)^{-4}(-2)=(3-2\alpha)^{-4}\Big[-(3-2\alpha)+6(1-\alpha)\Big]=\frac{3-4\alpha}{(3-2\alpha)^4}. \tag{44}$$

La derivada es positiva para $\alpha<3/4$ y negativa para $\alpha>3/4$, y se anula en

$$3-4\alpha=0\ \Rightarrow\ \alpha=\frac34\quad\left(x=\frac{3L}{4}\right). \tag{45}$$

Es, por tanto, un máximo. Su valor es $\sigma'=\dfrac{1/4}{(3/2)^3}=\dfrac{1/4}{27/8}=\dfrac{2}{27}$, de donde

$$\sigma_{max}=\frac{32PL}{\pi d^3}\cdot\frac{2}{27}=\frac{64\,PL}{27\,\pi\,d^3}\approx0{,}7545\,\frac{PL}{d^3}. \tag{46}$$

**Comprobación con números.** En $x=3L/4$ el momento es el 25 % del valor en el empotramiento, pero el diámetro es $1{,}5d$ (la mitad de $3d$) y el módulo resistente, que varía con $D^3$, es la octava parte: 12,5 %. Como $\sigma\propto M/S$, el esfuerzo resulta $25/12{,}5=2$ veces el del empotramiento, de acuerdo con $\sigma'=2/27$ frente a $1/27$.

**Paso 5: cálculo del giro.** Se sustituye en (32) el momento $M_x=P(L-x)$ y la inercia $I_x$:

$$\theta=\int_0^L\frac{P\,(L-x)}{E\,\dfrac{\pi}{64}d^4\left(3-\dfrac{2x}{L}\right)^4}\,dx=\frac{64\,P}{E\pi d^4}\int_0^L\frac{L-x}{\left(3-\dfrac{2x}{L}\right)^4}\,dx. \tag{47}$$

Se saca $L$ de $(L-x)$ y se cambia la variable: $u=x/L$, $du=dx/L$, con $x=0\Rightarrow u=0$ y $x=L\Rightarrow u=1$:

$$\theta=\frac{64\,PL^2}{E\pi d^4}\int_0^1\frac{1-u}{(3-2u)^4}\,du. \tag{48}$$

La integral se resuelve con $w=3-2u$. Entonces $u=\frac{3-w}{2}$, $1-u=\frac{w-1}{2}$ y $du=-\frac{dw}{2}$; los límites pasan de $u=0,1$ a $w=3,1$, y al invertirlos desaparece el signo menos:

$$\int_0^1\frac{1-u}{(3-2u)^4}\,du=\frac14\int_1^3\frac{w-1}{w^4}\,dw=\frac14\int_1^3\left(w^{-3}-w^{-4}\right)dw=\frac14\left[-\frac{1}{2w^2}+\frac{1}{3w^3}\right]_1^3. \tag{49}$$

Se evalúa: en $w=3$, $-\frac1{18}+\frac1{81}=-\frac{7}{162}$; en $w=1$, $-\frac12+\frac13=-\frac{27}{162}$. La diferencia es $\frac{20}{162}$ y, con el factor $\frac14$,

$$\int_0^1\frac{1-u}{(3-2u)^4}\,du=\frac{5}{162}. \tag{50}$$

Entonces

$$\theta=\frac{64\cdot5}{162}\frac{PL^2}{E\pi d^4}=\frac{160}{81}\frac{PL^2}{E\pi d^4}\approx0{,}6287\,\frac{PL^2}{Ed^4}\ \text{rad}. \tag{51}$$

La cantidad $PL^2/(Ed^4)$ es adimensional (fuerza × longitud² dividida entre fuerza/longitud² × longitud⁴), como corresponde a un ángulo en radianes.

**Paso 6: cálculo de la deflexión.** Se aplica (33), con el brazo $L-x$:

$$\delta=\int_0^L(L-x)\frac{P\,(L-x)}{E\,\dfrac{\pi}{64}d^4\left(3-\dfrac{2x}{L}\right)^4}\,dx=\frac{64\,P}{E\pi d^4}\int_0^L\frac{(L-x)^2}{\left(3-\dfrac{2x}{L}\right)^4}\,dx. \tag{52}$$

Con $u=x/L$ se tiene $(L-x)^2=L^2(1-u)^2$ y $dx=L\,du$:

$$\delta=\frac{64\,PL^3}{E\pi d^4}\int_0^1\frac{(1-u)^2}{(3-2u)^4}\,du. \tag{53}$$

Con $w=3-2u$, $(1-u)^2=\frac{(w-1)^2}{4}$:

$$\int_0^1\frac{(1-u)^2}{(3-2u)^4}\,du=\frac18\int_1^3\frac{(w-1)^2}{w^4}\,dw=\frac18\int_1^3\left(w^{-2}-2w^{-3}+w^{-4}\right)dw=\frac18\left[-\frac1w+\frac1{w^2}-\frac1{3w^3}\right]_1^3. \tag{54}$$

En $w=3$: $-\frac13+\frac19-\frac1{81}=-\frac{19}{81}$; en $w=1$: $-1+1-\frac13=-\frac{27}{81}$. La diferencia es $\frac{8}{81}$, y con el factor $\frac18$ la integral vale $\frac1{81}$. Entonces

$$\delta_{max}=\frac{64}{81}\frac{PL^3}{E\pi d^4}\approx0{,}2515\,\frac{PL^3}{Ed^4}. \tag{55}$$

Las dimensiones de $PL^3/(Ed^4)$ son de longitud, como corresponde a una deflexión.

**Paso 7: comparación con la viga de sección constante.** La viga de referencia es un cilindro de diámetro $3d$ en toda su longitud, con $I_{ref}=\dfrac{\pi(3d)^4}{64}=\dfrac{81\pi d^4}{64}$ y $M_{max}=PL$. Sus valores, con las fórmulas del voladizo con carga en el extremo, son:

$$\sigma_{ref}=\frac{32\,PL}{\pi(3d)^3}=\frac{32\,PL}{27\,\pi d^3}, \tag{56}$$

$$\theta_{ref}=\frac{PL^2}{2EI_{ref}}=\frac{32}{81}\frac{PL^2}{E\pi d^4}, \tag{57}$$

$$\delta_{ref}=\frac{PL^3}{3EI_{ref}}=\frac{64}{243}\frac{PL^3}{E\pi d^4}. \tag{58}$$

Las razones son

$$\frac{\sigma_{max}}{\sigma_{ref}}=\frac{64/27}{32/27}=2,\qquad\frac{\delta_{max}}{\delta_{ref}}=\frac{64/81}{64/243}=3,\qquad\frac{\theta}{\theta_{ref}}=\frac{160/81}{32/81}=5. \tag{59}$$

**Resultados del Problema 35**

- Sección del esfuerzo máximo: $x=\dfrac{3L}{4}$, con $\sigma_{max}=\dfrac{64\,PL}{27\,\pi d^3}$ (2 veces el de la viga constante).
- Deflexión máxima (extremo libre): $\delta_{max}=\dfrac{64}{81}\dfrac{PL^3}{E\pi d^4}\approx0{,}2515\dfrac{PL^3}{Ed^4}$ (3 veces).
- Giro en el extremo libre: $\theta=\dfrac{160}{81}\dfrac{PL^2}{E\pi d^4}\approx0{,}6287\dfrac{PL^2}{Ed^4}$ (5 veces).

### 5.4 Problema 36: viga de altura variable con carga uniforme

**Enunciado.** Determine en cuáles secciones transversales de las vigas se desarrollarán los esfuerzos normales máximos, y cuántas veces $\sigma_{max}$, $|f|_{max}$ y $|\theta|_{max}$ son mayores que en vigas similares de sección transversal constante (máxima). Además, calcule la máxima deflexión de la viga y el giro en el extremo libre.

**Datos y supuesto.** Voladizo de longitud $L$ y sección rectangular de ancho $b$ constante (como muestra la figura) y altura que disminuye linealmente de $3h$ a $h$. Carga uniforme $q$ sobre toda la longitud y carga concentrada $P=3qL$ en el extremo libre.

<script type="text/tikz">
\begin{tikzpicture}[>=stealth]
\draw[thick] (0,1.5)--(6,0.5)--(6,-0.5)--(0,-1.5)--cycle;
\foreach \y in {-1.8,-1.5,...,1.8}{\draw (0,\y)--(-0.25,\y-0.25);}
\draw[thick] (0,2)--(0,-2);
\draw[blue] (0,2.4)--(6,2.4);
\foreach \x in {0.3,1,...,5.7}{\draw[->,blue] (\x,2.4)--(\x,{1.55-\x/6});}
\node[blue] at (3,2.75) {$q$};
\draw[->,very thick,red] (6,3.1)--(6,0.55) node[at start,above]{$P=3qL$};
\draw[<->] (-0.7,1.5)--(-0.7,-1.5) node[midway,left]{$3h$};
\draw[<->] (6.5,0.5)--(6.5,-0.5) node[midway,right]{$h$};
\draw[<->] (0,-2.3)--(6,-2.3) node[midway,below]{$L$};
\node at (3,-3) {secci\'on rectangular de ancho $b$ constante; altura $3h$ en el empotramiento y $h$ en el extremo libre};
\end{tikzpicture}
</script>

Figura 11: Enunciado del Problema 36: voladizo de sección rectangular, con altura $3h$ en el empotramiento y $h$ en el extremo libre, carga uniforme $q$ en toda la longitud $L$ y carga concentrada $P=3qL$ en el extremo libre.

**Paso 1: esquema y fuerzas internas.** Se corta la viga en la sección $x$ (Fig. 12). El tramo libre, de longitud $L-x$, soporta la carga uniforme $q$ sobre esa longitud (resultante $q(L-x)$, aplicada en el punto medio del tramo, a $(L-x)/2$ de la sección) y la carga concentrada $3qL$ en el extremo, a la distancia $L-x$. Las fuerzas internas son

$$V_x=q\,(L-x)+3qL=4qL-q\,x=qL\left(4-\frac{x}{L}\right), \tag{60}$$

$$M_x=3qL(L-x)+\frac12q\,(L-x)^2=qL^2\left[3\left(1-\frac{x}{L}\right)+\frac12\left(1-\frac{x}{L}\right)^2\right]. \tag{61}$$

En el empotramiento ($x=0$): $M_{max}=qL^2\left(3+\frac12\right)=3{,}5\,qL^2$. En el extremo libre ($x=L$): $M=0$.

<script type="text/tikz">
\begin{tikzpicture}[>=stealth]
\node[anchor=west] at (-1,3.6) {(a) Viga, cargas y sistema de coordenadas};
\draw[thick] (0,1.5)--(6,0.5)--(6,-0.5)--(0,-1.5)--cycle;
\foreach \y in {-1.8,-1.5,...,1.8}{\draw (0,\y)--(-0.25,\y-0.25);}
\draw[blue] (0,2.4)--(6,2.4);
\foreach \x in {0.3,1,...,5.7}{\draw[->,blue] (\x,2.4)--(\x,{1.55-\x/6});}
\node[blue] at (1.2,2.75) {$q$};
\draw[->,very thick,red] (6,3.1)--(6,0.55) node[at start,above]{$P=3qL$};
\draw[red,dashed] (3.5,2.0)--(3.5,-1.9) node[below]{secci\'on $x$-$x$};
\draw[<->] (0,-2.5)--(3.5,-2.5) node[midway,below]{$x$};
\draw[<->] (3.5,-2.5)--(6,-2.5) node[midway,below]{$L-x$};
\node at (-0.9,0) {$3h$}; \node at (6.5,0) {$h$};
\begin{scope}[yshift=-7cm]
\node[anchor=west] at (-1,2.6) {(b) Tramo libre en equilibrio};
\draw[thick] (3.5,0.92)--(6,0.5)--(6,-0.5)--(3.5,-0.92)--cycle;
\draw[blue] (3.5,1.5)--(6,1.5); \foreach \x in {3.8,4.4,5,5.6}{\draw[->,blue] (\x,1.5)--(\x,1.0);}
\node[blue] at (4.7,1.8) {$q$};
\draw[->,very thick,red] (6,2.4)--(6,0.55) node[at start,above]{$3qL$};
\draw[->,thick] (3.5,0)--(3.5,-1.4) node[below]{$V_x$};
\draw[->,thick] (3.0,0.6) arc (130:-130:0.7) node[left]{$M_x$};
\draw[<->] (3.5,-2.0)--(6,-2.0) node[midway,below]{$L-x$};
\end{scope}
\begin{scope}[xshift=9.5cm,yshift=-4cm]
\node at (0,2.3) {(c) Secci\'on $x$-$x$};
\draw[thick,fill=gray!15] (-0.6,-1)rectangle(0.6,1);
\draw[<->] (-0.9,-1)--(-0.9,1) node[midway,left]{$h_x$};
\draw[<->] (-0.6,-1.3)--(0.6,-1.3) node[midway,below]{$b$};
\node at (0,-2.2) {$h_x=h\,(3-2x/L)$};
\end{scope}
\end{tikzpicture}
</script>

Figura 12: Problema 36: (a) viga, cargas y corte en la sección $x$; (b) tramo libre en equilibrio con $V_x$ y $M_x$; (c) sección rectangular $x$–$x$.

**Paso 2: variación del peralte.** La altura disminuye linealmente de $3h$ a $h$, es decir, $2h$ en la longitud $L$:

$$h_x=3h-\frac{2h}{L}x=h\left(3-\frac{2x}{L}\right). \tag{62}$$

Comprobación: $x=0$ da $3h$ y $x=L$ da $h$. El momento de inercia del rectángulo es

$$I_x=\frac1{12}b\,h_x^3=\frac1{12}b\,h^3\left(3-\frac{2x}{L}\right)^3. \tag{63}$$

Aquí el exponente es 3, porque en un rectángulo $I$ varía con el cubo de la altura.

**Paso 3: cálculo del esfuerzo normal.** Con $c=h_x/2$, el esfuerzo extremo es

$$\sigma=\frac{M_x\,c}{I_x}=\frac{M_x\,(h_x/2)}{b\,h_x^3/12}=\frac{6\,M_x}{b\,h_x^2}. \tag{64}$$

Con $h_x=h(3-2x/L)$ y (61):

$$\sigma=\frac{6\,qL^2}{b\,h^2}\cdot\frac{3\left(1-\dfrac{x}{L}\right)+\dfrac12\left(1-\dfrac{x}{L}\right)^2}{\left(3-\dfrac{2x}{L}\right)^2}. \tag{65}$$

Se define el esfuerzo adimensional dividiendo entre $6qL^2/(bh^2)$, con $\alpha=x/L$:

$$\sigma'=\frac{\sigma}{\dfrac{6\,qL^2}{b\,h^2}}=\frac{3(1-\alpha)+\dfrac12(1-\alpha)^2}{(3-2\alpha)^2}. \tag{66}$$

Se simplifica el numerador multiplicando y dividiendo por 2 y sacando factor común $(1-\alpha)$:

$$\sigma'=\frac{6(1-\alpha)+(1-\alpha)^2}{2(3-2\alpha)^2}=\frac{(1-\alpha)\big[6+(1-\alpha)\big]}{2(3-2\alpha)^2}=\frac{(1-\alpha)(7-\alpha)}{2(3-2\alpha)^2},\qquad0\le\alpha\le1. \tag{67}$$

Se mantiene el cuadrado del denominador en todas las líneas. En el empotramiento $\sigma'(0)=\dfrac{7}{2\cdot9}=\dfrac7{18}$ y en el extremo libre $\sigma'(1)=0$ (Tabla 6 y Fig. 13).

**Tabla 6:** Problema 36: perfil de esfuerzos $\sigma'(\alpha)$

| $\alpha$ | 0 | 0,2 | 0,4 | 0,6 | 0,8 | 1,0 |
|---|---|---|---|---|---|---|
| $\sigma'$ | 0,3889 | 0,4024 | 0,4091 | 0,3951 | 0,3163 | 0 |

**Paso 4: sección del esfuerzo máximo.** Se escribe $\sigma'=N/D$ con $N=(1-\alpha)(7-\alpha)=7-8\alpha+\alpha^2$ y $D=2(3-2\alpha)^2$, de modo que $N'=-8+2\alpha$ y $D'=-8(3-2\alpha)$. Por la regla del cociente:

$$\frac{d\sigma'}{d\alpha}=\frac{N'D-ND'}{D^2}=\frac{(3-2\alpha)\Big[2(-8+2\alpha)(3-2\alpha)+8(7-8\alpha+\alpha^2)\Big]}{4(3-2\alpha)^4}=\frac{(3-2\alpha)(8-20\alpha)}{4(3-2\alpha)^4}=\frac{2-5\alpha}{(3-2\alpha)^3}. \tag{68}$$

El corchete se simplificó así: $2(-8+2\alpha)(3-2\alpha)=-48+44\alpha-8\alpha^2$, que sumado a $56-64\alpha+8\alpha^2$ da $8-20\alpha$. La derivada se anula en

$$2-5\alpha=0\ \Rightarrow\ \alpha=\frac25\quad(x=0{,}4L), \tag{69}$$

y cambia de positiva a negativa, de modo que es un máximo. En ese punto

$$\sigma'=\frac{(0{,}6)(6{,}6)}{2\,(2{,}2)^2}=\frac{3{,}96}{9{,}68}=\frac9{22}, \tag{70}$$

y por tanto

$$\sigma_{max}=\frac{6\,qL^2}{b\,h^2}\cdot\frac9{22}=\frac{27\,qL^2}{11\,b\,h^2}\approx2{,}455\,\frac{qL^2}{bh^2}. \tag{71}$$

La viga de referencia (altura $3h$ constante) tiene su esfuerzo máximo en el empotramiento: $\sigma_{ref}=\dfrac{6\,(3{,}5\,qL^2)}{b\,(3h)^2}=\dfrac{7\,qL^2}{3\,b\,h^2}\approx2{,}333\dfrac{qL^2}{bh^2}$, que coincide con $\sigma'(0)=7/18$. La razón es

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

Figura 13: Problema 36: perfil de esfuerzos $\sigma'(\alpha)$. El máximo está en $\alpha=2/5$ y es apenas mayor que el valor en el empotramiento.

**Paso 5: cálculo del giro.** Se sustituyen (61) y (63) en (32):

$$\theta=\int_0^L\frac{qL^2\left[3\left(1-\dfrac xL\right)+\dfrac12\left(1-\dfrac xL\right)^2\right]}{E\,\dfrac1{12}b\,h^3\left(3-\dfrac{2x}{L}\right)^3}\,dx. \tag{73}$$

Con $u=x/L$ y $dx=L\,du$:

$$\theta=\frac{12\,qL^3}{E\,b\,h^3}\int_0^1\frac{3(1-u)+\dfrac12(1-u)^2}{(3-2u)^3}\,du. \tag{74}$$

Al meter el factor 12 en el numerador, $12\left[3(1-u)+\frac12(1-u)^2\right]=6\left[6(1-u)+(1-u)^2\right]$, queda

$$\theta=\frac{6\,qL^3}{E\,b\,h^3}\int_0^1\frac{6(1-u)+(1-u)^2}{(3-2u)^3}\,du,\qquad6(1-u)+(1-u)^2=(1-u)(7-u). \tag{75}$$

Se conserva el cubo del denominador, que proviene de (63). Para integrar se usa $w=3-2u$: $1-u=\frac{w-1}2$, $7-u=\frac{w+11}2$ y $du=-\frac{dw}2$, con límites $w=3$ a $w=1$. Entonces $(1-u)(7-u)=\frac{(w-1)(w+11)}4=\frac{w^2+10w-11}4$ y

$$\int_0^1\frac{(1-u)(7-u)}{(3-2u)^3}\,du=\frac18\int_1^3\frac{w^2+10w-11}{w^3}\,dw=\frac18\int_1^3\left(\frac1w+\frac{10}{w^2}-\frac{11}{w^3}\right)dw=\frac18\left[\ln w-\frac{10}{w}+\frac{11}{2w^2}\right]_1^3. \tag{76}$$

En $w=3$: $\ln3-\frac{10}3+\frac{11}{18}=\ln3-\frac{49}{18}$. En $w=1$: $-10+\frac{11}2=-\frac{81}{18}$. La diferencia es $\ln3+\frac{32}{18}=\ln3+\frac{16}9$, y con el factor $\frac18$ la integral vale $\frac{\ln3}8+\frac29$. Aparece el logaritmo natural porque el integrando contiene un término $1/w$. Entonces

$$\theta=6\left(\frac{\ln3}8+\frac29\right)\frac{qL^3}{Ebh^3}=\left(\frac34\ln3+\frac43\right)\frac{qL^3}{Ebh^3}\approx2{,}157\,\frac{qL^3}{Ebh^3}\ \text{rad}. \tag{77}$$

**Paso 6: cálculo de la deflexión.** Con el mismo procedimiento se obtiene la deflexión aplicando (33), con el brazo $L-x=L(1-u)$:

$$\delta=\frac{6\,qL^4}{E\,b\,h^3}\int_0^1\frac{(1-u)^2(7-u)}{(3-2u)^3}\,du. \tag{78}$$

Con $w=3-2u$, $(1-u)^2(7-u)=\frac{(w-1)^2(w+11)}8$ y $du=\frac{dw}2$ (con los límites ya invertidos). Como $(w-1)^2(w+11)=w^3+9w^2-21w+11$:

$$\int_0^1\frac{(1-u)^2(7-u)}{(3-2u)^3}\,du=\frac1{16}\int_1^3\left(1+\frac9w-\frac{21}{w^2}+\frac{11}{w^3}\right)dw=\frac1{16}\left[w+9\ln w+\frac{21}{w}-\frac{11}{2w^2}\right]_1^3. \tag{79}$$

En $w=3$: $3+9\ln3+7-\frac{11}{18}=\frac{169}{18}+9\ln3$. En $w=1$: $1+21-\frac{11}2=\frac{297}{18}$. La diferencia es $9\ln3-\frac{128}{18}=9\ln3-\frac{64}9$, y con el factor $\frac1{16}$ la integral vale $\frac9{16}\ln3-\frac49$. Entonces

$$\delta_{max}=6\left(\frac9{16}\ln3-\frac49\right)\frac{qL^4}{Ebh^3}=\left(\frac{27}8\ln3-\frac83\right)\frac{qL^4}{Ebh^3}\approx1{,}041\,\frac{qL^4}{Ebh^3}. \tag{80}$$

**Paso 7: comparación con la viga de sección constante.** La viga de referencia es rectangular de altura $3h$ constante, con $I_{ref}=\dfrac{b(3h)^3}{12}=\dfrac{9\,bh^3}4$. Se superponen los efectos de $P=3qL$ y de $q$ con las fórmulas del voladizo:

$$\theta_{ref}=\frac{PL^2}{2EI_{ref}}+\frac{qL^3}{6EI_{ref}}=\left(\frac32+\frac16\right)\frac{qL^3}{EI_{ref}}=\frac{20}{27}\frac{qL^3}{Ebh^3}, \tag{81}$$

$$\delta_{ref}=\frac{PL^3}{3EI_{ref}}+\frac{qL^4}{8EI_{ref}}=\left(1+\frac18\right)\frac{qL^4}{EI_{ref}}=\frac12\frac{qL^4}{Ebh^3}. \tag{82}$$

Las razones son

$$\frac{\theta}{\theta_{ref}}=\frac{27}{20}\left(\frac34\ln3+\frac43\right)\approx2{,}91,\qquad\frac{\delta_{max}}{\delta_{ref}}=2\left(\frac{27}8\ln3-\frac83\right)\approx2{,}08. \tag{83}$$

**Resultados del Problema 36**

- Sección del esfuerzo máximo: $x=0{,}4L$, con $\sigma_{max}=\dfrac{27\,qL^2}{11\,bh^2}$ ($\approx1{,}05$ veces el de la viga constante).
- Deflexión máxima (extremo libre): $\delta_{max}=\left(\dfrac{27}8\ln3-\dfrac83\right)\dfrac{qL^4}{Ebh^3}\approx1{,}041\dfrac{qL^4}{Ebh^3}$ ($\approx2{,}08$ veces).
- Giro en el extremo libre: $\theta=\left(\dfrac34\ln3+\dfrac43\right)\dfrac{qL^3}{Ebh^3}\approx2{,}157\dfrac{qL^3}{Ebh^3}$ ($\approx2{,}91$ veces).

### 5.5 Problema 37: viga troncocónica en voladizo con carga triangular

**Enunciado.** Determine en cuáles secciones transversales de las vigas se desarrollarán los esfuerzos normales máximos, y cuántas veces $\sigma_{max}$, $|f|_{max}$ y $|\theta|_{max}$ son mayores que en vigas similares de sección transversal constante (máxima). Además, calcule la máxima deflexión de la viga y el giro máximo.

<script type="text/tikz">
\begin{tikzpicture}[>=stealth]
\draw[thick] (0,1.5)--(6,0.5)--(6,-0.5)--(0,-1.5)--cycle;
\foreach \y in {-1.8,-1.5,...,1.8}{\draw (0,\y)--(-0.25,\y-0.25);}
\draw[thick] (0,2)--(0,-2);
\draw[blue] (0,1.7)--(6,2.9)--(6,0.55);
\foreach \x in {1,2,3,4,5,6}{\draw[->,blue] (\x,{1.7+1.2*\x/6})--(\x,{1.55-\x/6});}
\node[blue] at (6.4,2.7) {$q$};
\draw[<->] (-0.7,1.5)--(-0.7,-1.5) node[midway,left]{$3d$};
\draw[<->] (6.9,0.5)--(6.9,-0.5) node[midway,right]{$d$};
\draw[<->] (0,-2.3)--(6,-2.3) node[midway,below]{$L$};
\node at (3,-3) {secci\'on circular: di\'ametro $3d$ en el empotramiento y $d$ en el extremo libre};
\end{tikzpicture}
</script>

Figura 14: Enunciado del Problema 37: voladizo troncocónico de longitud $L$, con diámetro $3d$ en el empotramiento y $d$ en el extremo libre, y carga triangular creciente de 0 a $q$ hacia el extremo libre.

**Datos.** Voladizo de sección circular, con diámetro $3d$ en $x=0$ y $d$ en $x=L$, que varía de forma lineal. Carga distribuida triangular $q(x)=q\,(x/L)$ hacia abajo. El módulo $E$ es constante.

**Paso 1: esquema y fuerzas internas.** Se coloca el eje $x$ desde el empotramiento y se corta la viga en la sección $x$ (Fig. 15a). El tramo libre tiene longitud $L-x$ y sobre él actúa una carga trapezoidal cuya intensidad pasa de $q\,(x/L)$ en el corte a $q$ en el extremo libre (Fig. 15b). Descomponiendo el trapecio en un rectángulo y un triángulo, el equilibrio da:

$$V_x=\frac{q\,x\,(L-x)}{L}+\frac{q\,(L-x)^2}{2L}=\frac{qL}2\left[1-\left(\frac xL\right)^2\right], \tag{84}$$

$$M_x=\frac{q\,x\,(L-x)^2}{2L}+\frac{q\,(L-x)^3}{3L}=\frac{qL^2}6\left(1-\frac xL\right)^2\left(2+\frac xL\right). \tag{85}$$

El momento es máximo en el empotramiento, $x=0$: $M_{max}=qL^2/3$.

<script type="text/tikz">
\begin{tikzpicture}[>=stealth]
\node[anchor=west] at (-1,3.9) {(a) Viga y sistema de coordenadas};
\draw[thick] (0,1.5)--(6,0.5)--(6,-0.5)--(0,-1.5)--cycle;
\foreach \y in {-1.8,-1.5,...,1.8}{\draw (0,\y)--(-0.25,\y-0.25);}
\draw[blue] (0,1.7)--(6,2.9);
\foreach \x in {1,2,3,4,5,6}{\draw[->,blue] (\x,{1.7+1.2*\x/6})--(\x,{1.55-\x/6});}
\node[blue] at (6.4,2.7) {$q$};
\draw[red,dashed] (3.5,3.2)--(3.5,-1.9) node[below]{secci\'on $x$-$x$};
\draw[<->] (0,-2.5)--(3.5,-2.5) node[midway,below]{$x$};
\draw[<->] (3.5,-2.5)--(6,-2.5) node[midway,below]{$L-x$};
\node at (-0.9,0) {$3d$}; \node at (6.9,0) {$d$};
\begin{scope}[yshift=-7cm]
\node[anchor=west] at (-1,2.8) {(b) Tramo libre en equilibrio};
\draw[thick] (3.5,0.92)--(6,0.5)--(6,-0.5)--(3.5,-0.92)--cycle;
\draw[blue] (3.5,1.5)--(6,2.0)--(6,1.0)--(3.5,1.0)--cycle;
\foreach \x in {3.8,4.4,5,5.6}{\draw[->,blue] (\x,{1.5+0.2*(\x-3.5)/1})--(\x,1.0);}
\node[blue] at (4.7,2.4) {$q$};
\draw[->,thick] (3.5,0)--(3.5,-1.4) node[below]{$V_x$};
\draw[->,thick] (3.0,0.6) arc (130:-130:0.7) node[left]{$M_x$};
\draw[<->] (3.5,-2.0)--(6,-2.0) node[midway,below]{$L-x$};
\end{scope}
\begin{scope}[xshift=9.5cm,yshift=-4cm]
\node at (0,2.3) {(c) Secci\'on $x$-$x$};
\draw[thick,fill=gray!15] (0,0) circle(1);
\draw[<->] (-1,-1.3)--(1,-1.3) node[midway,below]{$d_x$};
\node at (0,-2.2) {$d_x=d\,(3-2x/L)$};
\end{scope}
\end{tikzpicture}
</script>

Figura 15: Problema 37: (a) viga, coordenadas y corte en la sección $x$; (b) tramo libre en equilibrio con $V_x$ y $M_x$; (c) sección transversal $x$–$x$.

**Paso 2: variación de la sección.** El diámetro varía linealmente de $3d$ a $d$ a lo largo de $L$, es decir, disminuye $2d$ en la longitud $L$:

$$d_x=3d-\frac{2d}{L}x=d\left(3-\frac{2x}{L}\right). \tag{86}$$

Comprobación: en $x=0$ da $3d$ y en $x=L$ da $d$. El área y el momento de inercia de la sección circular de diámetro $d_x$ son

$$A_x=\frac\pi4d^2\left(3-\frac{2x}L\right)^2,\qquad I_x=\frac\pi{64}d^4\left(3-\frac{2x}L\right)^4. \tag{87}$$

**Paso 3: cálculo del esfuerzo.** La fibra extrema está a $y=d_x/2=\dfrac d2\left(3-\dfrac{2x}L\right)$. Sustituyendo en (31) y definiendo $\alpha=x/L$:

$$\sigma_x=\frac{32\,qL^2}{\pi d^3}\cdot\frac{(1-x/L)^2(2+x/L)}{6\,(3-2x/L)^3}\ \Rightarrow\ \sigma'(\alpha)=\frac{\sigma_x}{32qL^2/(\pi d^3)}=\frac{(1-\alpha)^2(2+\alpha)}{6\,(3-2\alpha)^3},\quad0\le\alpha\le1. \tag{88}$$

La Tabla 7 y la Fig. 16 muestran el perfil de esfuerzos. En el empotramiento ($\alpha=0$) vale $1/81$, y en el extremo libre ($\alpha=1$) vale 0.

**Tabla 7:** Problema 37: perfil de esfuerzos $\sigma'(\alpha)$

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

Figura 16: Problema 37: perfil de esfuerzos $\sigma'(\alpha)$. El esfuerzo crece desde el empotramiento, alcanza su máximo en $\alpha=1/3$ y cae a cero en el extremo libre.

**Paso 4: sección del esfuerzo máximo.** Derivando (88) por la regla del cociente con $N(\alpha)=2-3\alpha+\alpha^3$ y $D(\alpha)=6(3-2\alpha)^3$:

$$\frac{d\sigma'}{d\alpha}=\frac{-3(1-\alpha^2)\cdot6(3-2\alpha)^3-(1-\alpha)^2(2+\alpha)(-36)(3-2\alpha)^2}{36\,(3-2\alpha)^6}=\frac{(1-\alpha)(1-3\alpha)}{2\,(3-2\alpha)^4}=0\ \Rightarrow\ \alpha=\frac13\quad\left(x=\frac L3\right). \tag{89}$$

La derivada pasa de positiva a negativa en $\alpha=1/3$, confirmando un máximo donde $\sigma'(1/3)=2/147$:

$$\sigma_{max}=\frac{32\,qL^2}{\pi d^3}\cdot\frac2{147}=\frac{64\,qL^2}{147\,\pi d^3}\approx0{,}1386\,\frac{qL^2}{d^3}. \tag{90}$$

**Paso 5: cálculo del giro.** Sustituyendo (85) y (87) en (32) con $u=x/L$ y $w=3-2u$ ($du=-dw/2$, límites invertidos de $w=1$ a $w=3$):

$$\theta=\frac{32\,qL^3}{3E\pi d^4}\int_0^1\frac{(1-u)^2(2+u)}{(3-2u)^4}\,du=\frac{32\,qL^3}{48\,E\pi d^4}\int_1^3\left(-\frac1w+\frac9{w^2}-\frac{15}{w^3}+\frac7{w^4}\right)dw=\left(\frac{256}{243}-\frac23\ln3\right)\frac{qL^3}{E\pi d^4}\approx0{,}1022\,\frac{qL^3}{Ed^4}\ \text{rad}. \tag{91}$$

**Paso 6: cálculo de la deflexión.** Aplicando (33) con el brazo $L-x=L(1-u)$ y $w=3-2u$:

$$\delta=\frac{32\,qL^4}{3E\pi d^4}\int_0^1\frac{(1-u)^3(2+u)}{(3-2u)^4}\,du=\frac{32\,qL^4}{96\,E\pi d^4}\int_1^3\left(-1+\frac{10}w-\frac{24}{w^2}+\frac{22}{w^3}-\frac7{w^4}\right)dw=\left(\frac{10}3\ln3-\frac{848}{243}\right)\frac{qL^4}{E\pi d^4}\approx0{,}05486\,\frac{qL^4}{Ed^4}. \tag{92}$$

**Paso 7: comparación con la viga de sección constante.** La viga de referencia es un cilindro de diámetro $3d$ ($I_{ref}=81\pi d^4/64$) con carga triangular creciente hasta $q$ en el extremo libre:

$$\sigma_{ref}=\frac{32\,qL^2}{81\,\pi d^3},\qquad\delta_{ref}=\frac{11\,qL^4}{120\,EI_{ref}}=\frac{88}{1215}\frac{qL^4}{E\pi d^4},\qquad\theta_{ref}=\frac{qL^3}{8\,EI_{ref}}=\frac8{81}\frac{qL^3}{E\pi d^4}. \tag{93}$$

Las razones son

$$\frac{\sigma_{max}}{\sigma_{ref}}=\frac{54}{49}\approx1{,}10,\qquad\frac{\delta_{max}}{\delta_{ref}}=\frac{2025}{44}\ln3-\frac{530}{11}\approx2{,}38,\qquad\frac\theta{\theta_{ref}}=\frac{32}3-\frac{27}4\ln3\approx3{,}25. \tag{94}$$

**Resultados del Problema 37**

- Sección del esfuerzo máximo: $x=L/3$, con $\sigma_{max}=\dfrac{64\,qL^2}{147\,\pi d^3}\approx0{,}1386\dfrac{qL^2}{d^3}$ (1,10 veces el de la viga constante).
- Deflexión máxima (extremo libre): $\delta_{max}=\left(\dfrac{10}3\ln3-\dfrac{848}{243}\right)\dfrac{qL^4}{E\pi d^4}\approx0{,}05486\dfrac{qL^4}{Ed^4}$ (2,38 veces).
- Giro máximo (extremo libre): $\theta=\left(\dfrac{256}{243}-\dfrac23\ln3\right)\dfrac{qL^3}{E\pi d^4}\approx0{,}1022\dfrac{qL^3}{Ed^4}$ rad (3,25 veces).

### 5.6 Problema 38: viga simplemente apoyada de altura variable con carga uniforme

**Enunciado.** Determine en cuáles secciones transversales de las vigas se desarrollarán los esfuerzos normales máximos, y cuántas veces $\sigma_{max}$, $|f|_{max}$ y $|\theta|_{max}$ son mayores que en vigas similares de sección transversal constante (máxima). Además, calcule la máxima deflexión de la viga y el giro máximo.

<script type="text/tikz">
\begin{tikzpicture}[>=stealth]
\draw[thick] (0,0.5)--(3,1)--(6,0.5)--(6,-0.5)--(3,-1)--(0,-0.5)--cycle;
\draw[dash dot] (-0.3,0)--(6.3,0);
\draw[blue] (0,1.9)--(6,1.9);
\foreach \x in {0.3,0.9,...,5.7}{\draw[->,blue] (\x,1.9)--(\x,{1.05-0.5*abs(\x-3)/3});}
\node[blue] at (3,2.25) {$q$};
\draw (0,-0.5)--(-0.3,-1.1)--(0.3,-1.1)--cycle;
\draw (6,-0.5)--(5.7,-1.1)--(6.3,-1.1)--cycle;
\draw[<->] (-0.6,0.5)--(-0.6,-0.5) node[midway,left]{$h$};
\draw[<->] (3.4,1)--(3.4,-1) node[midway,right]{$2h$};
\draw[<->] (0,-1.6)--(6,-1.6) node[midway,below]{$L$};
\node at (3,-2.3) {secci\'on rectangular de ancho $b$ constante; altura $h$ en los apoyos y $2h$ en el centro del claro};
\end{tikzpicture}
</script>

Figura 17: Enunciado del Problema 38: viga simplemente apoyada de sección rectangular y ancho $b$ constante, con altura $h$ en los apoyos y $2h$ en el centro del claro, bajo carga uniforme $q$.

**Datos.** Viga simplemente apoyada de luz $L$ y sección rectangular de ancho $b$ constante, cuya altura crece linealmente de $h$ en los apoyos a $2h$ en el centro del claro ($x=L/2$). Carga uniforme $q$ en toda la longitud. Por simetría, basta analizar el tramo izquierdo $0\le x\le L/2$.

**Paso 1: esquema y fuerzas internas.** Por simetría, las reacciones verticales en los apoyos valen $R_A=R_B=qL/2$ (Fig. 18a). Cortando en $x\in[0,L/2]$ y equilibrando el segmento izquierdo (Fig. 18b):

$$V_x=\frac{qL}2-q\,x=\frac{qL}2\left(1-\frac{2x}L\right),\qquad M_x=\frac{qL}2x-\frac{q\,x^2}2=\frac{qL^2}2\,\frac xL\left(1-\frac xL\right). \tag{95}$$

En el centro del claro ($x=L/2$), el momento flector es máximo con valor $M_{max}=qL^2/8$.

<script type="text/tikz">
\begin{tikzpicture}[>=stealth]
\node[anchor=west] at (-1,3.0) {(a) Viga sim\'etrica y corte en $x$};
\draw[thick] (0,0.5)--(3,1)--(6,0.5)--(6,-0.5)--(3,-1)--(0,-0.5)--cycle;
\draw[blue] (0,1.9)--(6,1.9);
\foreach \x in {0.3,0.9,...,5.7}{\draw[->,blue] (\x,1.9)--(\x,1.2);}
\node[blue] at (0.6,2.25) {$q$};
\draw (0,-0.5)--(-0.3,-1.1)--(0.3,-1.1)--cycle; \draw (6,-0.5)--(5.7,-1.1)--(6.3,-1.1)--cycle;
\draw[->,red,thick] (0,-2.0)--(0,-1.15) node[at start,below]{$qL/2$};
\draw[->,red,thick] (6,-2.0)--(6,-1.15) node[at start,below]{$qL/2$};
\draw[red,dashed] (1.8,1.6)--(1.8,-1.3) node[below]{secci\'on $x$-$x$};
\draw[<->] (0,-3.0)--(1.8,-3.0) node[midway,below]{$x$};
\draw[<->] (3,-2.7)--(6,-2.7) node[midway,below]{$L/2$};
\begin{scope}[yshift=-7.5cm]
\node[anchor=west] at (-1,2.4) {(b) Tramo izquierdo en equilibrio};
\draw[thick] (0,0.5)--(1.8,0.8)--(1.8,-0.8)--(0,-0.5)--cycle;
\draw[blue] (0,1.5)--(1.8,1.5); \foreach \x in {0.3,0.9,1.5}{\draw[->,blue] (\x,1.5)--(\x,0.9);}
\node[blue] at (0.9,1.85) {$q$};
\draw[->,red,thick] (0,-1.6)--(0,-0.55) node[at start,below]{$qL/2$};
\draw[->,thick] (1.8,0)--(1.8,1.2) node[above]{$V_x$};
\draw[->,thick] (2.3,0.6) arc (50:-230:0.7) node[right]{$M_x$};
\draw[<->] (0,-2.2)--(1.8,-2.2) node[midway,below]{$x$};
\end{scope}
\begin{scope}[xshift=9.5cm,yshift=-4.5cm]
\node at (0,2.3) {(c) Secci\'on $x$-$x$};
\draw[thick,fill=gray!15] (-0.6,-1)rectangle(0.6,1);
\draw[<->] (-0.9,-1)--(-0.9,1) node[midway,left]{$h_x$};
\draw[<->] (-0.6,-1.3)--(0.6,-1.3) node[midway,below]{$b$};
\node at (0,-2.2) {$h_x=h\,(1+2x/L)$};
\end{scope}
\end{tikzpicture}
</script>

Figura 18: Problema 38: (a) viga simétrica y corte en el tramo izquierdo; (b) tramo izquierdo en equilibrio con $V_x$ y $M_x$; (c) sección rectangular $x$–$x$.

**Paso 2: variación del peralte ($0\le x\le L/2$).** La altura aumenta linealmente de $h$ en $x=0$ a $2h$ en $x=L/2$:

$$h_x=h+\frac{2h-h}{L/2}x=h\left(1+\frac{2x}L\right),\qquad I_x=\frac1{12}b\,h_x^3=\frac{bh^3}{12}\left(1+\frac{2x}L\right)^3. \tag{96}$$

**Paso 3: cálculo del esfuerzo normal.** Con $c=h_x/2$ y $\alpha=x/L$:

$$\sigma_x=\frac{6\,M_x}{b\,h_x^2}=\frac{6\,qL^2}{b\,h^2}\cdot\frac{(x/L)(1-x/L)}{2\,(1+2x/L)^2}\ \Rightarrow\ \sigma'(\alpha)=\frac{\sigma_x}{6qL^2/(bh^2)}=\frac{\alpha(1-\alpha)}{2\,(1+2\alpha)^2},\quad0\le\alpha\le\frac12. \tag{97}$$

En el centro del claro ($\alpha=0{,}5$) vale $1/32$, y en los apoyos ($\alpha=0$ y $\alpha=1$) vale 0 (Tabla 8 y Fig. 19).

**Tabla 8:** Problema 38: perfil simétrico de esfuerzos $\sigma'(\alpha)$

| $\alpha$ | 0 | 0,10 | 0,25 | 0,40 | 0,50 | 0,75 | 1,00 |
|---|---|---|---|---|---|---|---|
| $\sigma'$ | 0 | 0,03125 | 0,04167 | 0,03704 | 0,03125 | 0,04167 | 0 |

**Paso 4: secciones del esfuerzo máximo.** Derivando (97) en $[0,1/2]$:

$$\frac{d\sigma'}{d\alpha}=\frac{(1-2\alpha)\cdot2(1+2\alpha)^2-(\alpha-\alpha^2)\cdot8(1+2\alpha)}{4\,(1+2\alpha)^4}=\frac{1-4\alpha}{2\,(1+2\alpha)^3}=0\ \Rightarrow\ \alpha=\frac14. \tag{98}$$

Por simetría, el máximo ocurre en $x=L/4$ y $x=3L/4$, donde $\sigma'=1/24$:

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

Figura 19: Problema 38: perfil simétrico de esfuerzos $\sigma'(\alpha)$. Los máximos están en $\alpha=1/4$ y $\alpha=3/4$ ($\sigma'=1/24$).

**Paso 5: cálculo del giro.** Aplicando (34) con $u=x/L$ y $w=1+2u$ ($du=dw/2$, límites $w=1$ a $w=2$):

$$\theta_{max}=\frac{6\,qL^3}{Ebh^3}\int_0^{1/2}\frac{u(1-u)}{(1+2u)^3}\,du=\frac{6\,qL^3}{8\,Ebh^3}\int_1^2\left(-\frac1w+\frac4{w^2}-\frac3{w^3}\right)dw=\left(\frac{21}{32}-\frac34\ln2\right)\frac{qL^3}{Ebh^3}\approx0{,}1364\,\frac{qL^3}{Ebh^3}\ \text{rad}. \tag{100}$$

**Paso 6: cálculo de la deflexión.** Aplicando (34) con el brazo $x=Lu$ y $w=1+2u$:

$$\delta_{max}=\frac{6\,qL^4}{Ebh^3}\int_0^{1/2}\frac{u^2(1-u)}{(1+2u)^3}\,du=\frac{6\,qL^4}{16\,Ebh^3}\int_1^2\left(-1+\frac5w-\frac7{w^2}+\frac3{w^3}\right)dw=\left(\frac{15}8\ln2-\frac{81}{64}\right)\frac{qL^4}{Ebh^3}\approx0{,}03403\,\frac{qL^4}{Ebh^3}. \tag{101}$$

**Paso 7: comparación con la viga de sección constante.** La viga de referencia es rectangular $b\times2h$ ($I_{ref}=2bh^3/3$) simplemente apoyada bajo carga uniforme $q$:

$$\sigma_{ref}=\frac3{16}\frac{qL^2}{bh^2},\qquad\delta_{ref}=\frac5{256}\frac{qL^4}{Ebh^3},\qquad\theta_{ref}=\frac1{16}\frac{qL^3}{Ebh^3}. \tag{102}$$

Las razones son

$$\frac{\sigma_{max}}{\sigma_{ref}}=\frac43\approx1{,}33,\qquad\frac{\delta_{max}}{\delta_{ref}}=96\ln2-\frac{324}5\approx1{,}74,\qquad\frac{\theta_{max}}{\theta_{ref}}=\frac{21}2-12\ln2\approx2{,}18. \tag{103}$$

**Resultados del Problema 38**

- Secciones del esfuerzo máximo: $x=L/4$ y $x=3L/4$, con $\sigma_{max}=\dfrac{qL^2}{4\,bh^2}$ (1,33 veces el de la viga constante).
- Deflexión máxima (centro del claro): $\delta_{max}=\left(\dfrac{15}8\ln2-\dfrac{81}{64}\right)\dfrac{qL^4}{Ebh^3}\approx0{,}03403\dfrac{qL^4}{Ebh^3}$ (1,74 veces).
- Giro máximo (en los apoyos): $\theta_{max}=\left(\dfrac{21}{32}-\dfrac34\ln2\right)\dfrac{qL^3}{Ebh^3}\approx0{,}1364\dfrac{qL^3}{Ebh^3}$ rad (2,18 veces).

### 5.7 Problema 39: viga simplemente apoyada troncocónica con carga puntual

**Enunciado.** Determine en cuáles secciones transversales de las vigas se desarrollarán los esfuerzos normales máximos, y cuántas veces $\sigma_{max}$, $|f|_{max}$ y $|\theta|_{max}$ son mayores que en vigas similares de sección transversal constante (máxima). Además, calcule la máxima deflexión de la viga y el giro máximo.

<script type="text/tikz">
\begin{tikzpicture}[>=stealth]
\draw[thick] (0,0.5)--(3,1)--(6,0.5)--(6,-0.5)--(3,-1)--(0,-0.5)--cycle;
\draw[dash dot] (-0.3,0)--(6.3,0);
\draw[->,very thick,red] (3,2.2)--(3,1.05) node[at start,above]{$P$};
\draw (0,-0.5)--(-0.3,-1.1)--(0.3,-1.1)--cycle;
\draw (6,-0.5)--(5.7,-1.1)--(6.3,-1.1)--cycle;
\draw[<->] (-0.6,0.5)--(-0.6,-0.5) node[midway,left]{$d$};
\draw[<->] (3.4,1)--(3.4,-1) node[midway,right]{$2d$};
\draw[<->] (0,-1.6)--(6,-1.6) node[midway,below]{$L$};
\node at (3,-2.3) {secci\'on circular: di\'ametro $d$ en los apoyos y $2d$ en el centro del claro};
\end{tikzpicture}
</script>

Figura 20: Enunciado del Problema 39: viga simplemente apoyada troncocónica simétrica de longitud $L$, con diámetro $d$ en los apoyos y $2d$ en el centro del claro, y carga puntual $P$ en el centro.

**Datos.** Viga simplemente apoyada de sección circular maciza de longitud $L$, con diámetro $d$ en los apoyos y $2d$ en el centro del claro ($x=L/2$). Carga puntual $P$ en el centro del claro. Módulo $E$ constante.

**Paso 1: esquema y fuerzas internas.** Por simetría, las reacciones valen $R_A=R_B=P/2$ (Fig. 21a). En el tramo izquierdo $0\le x\le L/2$ (Fig. 21b):

$$V_x=\frac P2,\qquad M_x=\frac P2x=\frac{PL}2\left(\frac xL\right),\qquad M_{max}=\frac{PL}4. \tag{104}$$

<script type="text/tikz">
\begin{tikzpicture}[>=stealth]
\node[anchor=west] at (-1,3.0) {(a) Viga sim\'etrica y corte en $x$};
\draw[thick] (0,0.5)--(3,1)--(6,0.5)--(6,-0.5)--(3,-1)--(0,-0.5)--cycle;
\draw[->,very thick,red] (3,2.2)--(3,1.05) node[at start,above]{$P$};
\draw (0,-0.5)--(-0.3,-1.1)--(0.3,-1.1)--cycle; \draw (6,-0.5)--(5.7,-1.1)--(6.3,-1.1)--cycle;
\draw[->,red,thick] (0,-2.0)--(0,-1.15) node[at start,below]{$P/2$};
\draw[->,red,thick] (6,-2.0)--(6,-1.15) node[at start,below]{$P/2$};
\draw[red,dashed] (1.8,1.6)--(1.8,-1.3) node[below]{secci\'on $x$-$x$};
\draw[<->] (0,-3.0)--(1.8,-3.0) node[midway,below]{$x$};
\draw[<->] (0,-3.7)--(6,-3.7) node[midway,below]{$L$};
\begin{scope}[yshift=-8cm]
\node[anchor=west] at (-1,2.0) {(b) Tramo izquierdo en equilibrio};
\draw[thick] (0,0.5)--(1.8,0.8)--(1.8,-0.8)--(0,-0.5)--cycle;
\draw[->,red,thick] (0,-1.6)--(0,-0.55) node[at start,below]{$P/2$};
\draw[->,thick] (1.8,0)--(1.8,1.2) node[above]{$V_x$};
\draw[->,thick] (2.3,0.6) arc (50:-230:0.7) node[right]{$M_x$};
\draw[<->] (0,-2.2)--(1.8,-2.2) node[midway,below]{$x$};
\end{scope}
\begin{scope}[xshift=9.5cm,yshift=-4.5cm]
\node at (0,2.3) {(c) Secci\'on $x$-$x$};
\draw[thick,fill=gray!15] (0,0) circle(1);
\draw[<->] (-1,-1.3)--(1,-1.3) node[midway,below]{$d_x$};
\node at (0,-2.2) {$d_x=d\,(1+2x/L)$};
\end{scope}
\end{tikzpicture}
</script>

Figura 21: Problema 39: (a) viga simétrica y corte en el tramo izquierdo; (b) tramo izquierdo en equilibrio con $V_x$ y $M_x$; (c) sección transversal $x$–$x$.

**Paso 2: variación de la sección ($0\le x\le L/2$).** El diámetro crece linealmente desde $d$ en $x=0$ hasta $2d$ en $x=L/2$:

$$d_x=d+\frac{2d-d}{L/2}x=d\left(1+\frac{2x}L\right),\qquad I_x=\frac\pi{64}d^4\left(1+\frac{2x}L\right)^4. \tag{105}$$

**Paso 3: cálculo del esfuerzo.** Sustituyendo en (31) con $c=d_x/2$ y $\alpha=x/L$:

$$\sigma_x=\frac{32\,M_x}{\pi d_x^3}=\frac{32\,PL}{\pi d^3}\cdot\frac{x/L}{2\,(1+2x/L)^3}\ \Rightarrow\ \sigma'(\alpha)=\frac{\sigma_x}{32PL/(\pi d^3)}=\frac{\alpha}{2\,(1+2\alpha)^3},\quad0\le\alpha\le\frac12. \tag{106}$$

En el centro del claro ($\alpha=0{,}5$) vale $1/32$, y en los apoyos vale 0 (Tabla 9 y Fig. 22).

**Tabla 9:** Problema 39: perfil simétrico de esfuerzos $\sigma'(\alpha)$

| $\alpha$ | 0 | 0,10 | 0,25 | 0,40 | 0,50 | 0,75 | 1,00 |
|---|---|---|---|---|---|---|---|
| $\sigma'$ | 0 | 0,02894 | 0,03704 | 0,03429 | 0,03125 | 0,03704 | 0 |

**Paso 4: secciones del esfuerzo máximo.** Derivando (106) en $[0,1/2]$:

$$\frac{d\sigma'}{d\alpha}=\frac{2(1+2\alpha)^3-12\alpha(1+2\alpha)^2}{4\,(1+2\alpha)^6}=\frac{1-4\alpha}{2\,(1+2\alpha)^4}=0\ \Rightarrow\ \alpha=\frac14. \tag{107}$$

Por simetría, el máximo actúa en $x=L/4$ y $x=3L/4$, donde $\sigma'=1/27$:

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

Figura 22: Problema 39: perfil simétrico de esfuerzos $\sigma'(\alpha)$. Los máximos están en $\alpha=1/4$ y $\alpha=3/4$ ($\sigma'=1/27$).

**Paso 5: cálculo del giro.** Aplicando (34) con $u=x/L$ y $w=1+2u$:

$$\theta_{max}=\frac{32\,PL^2}{E\pi d^4}\int_0^{1/2}\frac{u}{(1+2u)^4}\,du=\frac{32\,PL^2}{4\,E\pi d^4}\int_1^2\left(w^{-3}-w^{-4}\right)dw=\frac23\frac{PL^2}{E\pi d^4}\approx0{,}2122\,\frac{PL^2}{Ed^4}\ \text{rad}. \tag{109}$$

**Paso 6: cálculo de la deflexión.** Aplicando (34) con el brazo $x=Lu$ y $w=1+2u$:

$$\delta_{max}=\frac{32\,PL^3}{E\pi d^4}\int_0^{1/2}\frac{u^2}{(1+2u)^4}\,du=\frac{32\,PL^3}{8\,E\pi d^4}\int_1^2\left(w^{-2}-2w^{-3}+w^{-4}\right)dw=\frac16\frac{PL^3}{E\pi d^4}\approx0{,}05305\,\frac{PL^3}{Ed^4}. \tag{110}$$

**Paso 7: comparación con la viga de sección constante.** La viga de referencia es un cilindro de diámetro $2d$ ($I_{ref}=\pi d^4/4$) simplemente apoyado con carga puntual central $P$:

$$\sigma_{ref}=\frac{PL}{\pi d^3},\qquad\delta_{ref}=\frac1{12}\frac{PL^3}{E\pi d^4},\qquad\theta_{ref}=\frac14\frac{PL^2}{E\pi d^4}. \tag{111}$$

Las razones son

$$\frac{\sigma_{max}}{\sigma_{ref}}=\frac{32}{27}\approx1{,}19,\qquad\frac{\delta_{max}}{\delta_{ref}}=\frac{1/6}{1/12}=2{,}00,\qquad\frac{\theta_{max}}{\theta_{ref}}=\frac{2/3}{1/4}=\frac83\approx2{,}67. \tag{112}$$

**Resultados del Problema 39**

- Secciones del esfuerzo máximo: $x=L/4$ y $x=3L/4$, con $\sigma_{max}=\dfrac{32\,PL}{27\,\pi d^3}\approx0{,}3773\dfrac{PL}{d^3}$ (1,19 veces el de la viga constante).
- Deflexión máxima (centro del claro): $\delta_{max}=\dfrac{PL^3}{6E\pi d^4}\approx0{,}05305\dfrac{PL^3}{Ed^4}$ (2 veces).
- Giro máximo (en los apoyos): $\theta_{max}=\dfrac{2\,PL^2}{3E\pi d^4}\approx0{,}2122\dfrac{PL^2}{Ed^4}$ (2,67 veces).

### 5.8 Verificación y errores frecuentes (Problemas 35 a 39)

**Verificaciones realizadas**

1. **Integración numérica directa.** Se evaluaron numéricamente las integrales del giro y de la deflexión de los cinco problemas. Los resultados coinciden con los valores exactos hasta la sexta cifra: $160/81=1{,}975309$ y $64/81=0{,}790123$ (Problema 35); $2{,}157293$ y $1{,}041150$ (Problema 36); $0{,}321090$ y $0{,}172329$, en unidades de $qL^3/(E\pi d^4)$ y $qL^4/(E\pi d^4)$ (Problema 37); $0{,}136390$ y $0{,}034026$, en unidades de $qL^3/(Ebh^3)$ y $qL^4/(Ebh^3)$ (Problema 38); y $2/3$ y $1/6$, en unidades de $PL^2/(E\pi d^4)$ y $PL^3/(E\pi d^4)$ (Problema 39).
2. **Máximos.** El máximo de $\sigma'$ calculado numéricamente cae en $\alpha=0{,}75$ (valor $0{,}07407=2/27$) en el Problema 35, en $\alpha=0{,}40$ (valor $0{,}40909=9/22$) en el Problema 36, en $\alpha=1/3$ (valor $0{,}013605=2/147$) en el Problema 37, y en $\alpha=0{,}25$ en los Problemas 38 (valor $0{,}041667=1/24$) y 39 (valor $0{,}037037=1/27$).
3. **Prueba de la sección máxima.** En la sección donde la viga variable alcanza su dimensión máxima, el esfuerzo debe coincidir con el de la viga de referencia. En el empotramiento ($\alpha=0$), $\sigma'(0)$ debe ser $1/27$ en el Problema 35 (porque $\sigma_{ref}=\frac{32PL}{27\pi d^3}$), $7/18$ en el Problema 36 (porque $\sigma_{ref}=\frac{7qL^2}{3bh^2}$ y $6\cdot\frac7{18}=\frac73$) y $1/81$ en el Problema 37 (porque $\sigma_{ref}=\frac{32qL^2}{81\pi d^3}$). En el centro del claro ($\alpha=1/2$), $\sigma'(1/2)=1/32$ reproduce $3qL^2/(16bh^2)$ en el Problema 38 y $PL/(\pi d^3)$ en el Problema 39. Todos se cumplen.
4. **Prueba del brazo.** La fórmula (33) reproduce $PL^3/(3EI)$ en el voladizo prismático, y la fórmula (34) reproduce $PL^3/(48EI)$ en la viga prismática simplemente apoyada con carga central, pues $\displaystyle\int_0^{L/2}x\,\frac{Px/2}{EI}\,dx=\frac{PL^3}{48EI}$.
5. **Consistencia dimensional.** Todas las expresiones finales de $\theta$ son adimensionales (radianes) y todas las de $\delta$ tienen dimensión de longitud.

**Errores frecuentes**

- **Perder un exponente.** En la sección circular, $I\propto(3-2\alpha)^4$ o $(1+2\alpha)^4$ y $S=I/c$ lleva exponente 3, por lo que $\sigma'$ lleva exponente 3 y las integrales de $\theta$ y $\delta$ llevan exponente 4 en el denominador. En la sección rectangular, $I$ lleva exponente 3 y $S$ exponente 2: $\sigma'$ lleva exponente 2 y las integrales llevan exponente 3. Perder un exponente al simplificar elimina el máximo interior del perfil de esfuerzos y produce valores de $\theta$ y $\delta$ varias veces mayores que los correctos.
- **Usar un brazo equivocado en la deflexión.** En el voladizo con origen en el empotramiento el brazo hasta el extremo libre es $L-x$; en las vigas simplemente apoyadas simétricas, integradas desde el apoyo hasta $L/2$, el brazo desde el apoyo es $x$.
- **Normalizar con una constante equivocada.** $\sigma'$ debe valer exactamente $\sigma_{ref}$ dividido por la constante de normalización en la sección de dimensión máxima (prueba de la sección máxima).
- **Olvidar las dimensiones.** $\theta$ es adimensional y $\delta$ tiene dimensión de longitud; si no salen, hay un error.

**Resumen comparativo**

**Tabla 10:** Resultados de los Problemas 35 a 39 y razón respecto a la viga de sección constante

| Problema | Magnitud | Valor | Razón |
|---|---|---|---|
| 35 | Sección de $\sigma_{max}$ | $x=\frac34L$ | – |
| 35 | $\sigma_{max}$ | $\dfrac{64\,PL}{27\pi d^3}$ | 2 |
| 35 | $\delta_{max}$ | $0{,}2515\,\dfrac{PL^3}{Ed^4}$ | 3 |
| 35 | $\theta$ | $0{,}6287\,\dfrac{PL^2}{Ed^4}$ | 5 |
| 36 | Sección de $\sigma_{max}$ | $x=0{,}4L$ | – |
| 36 | $\sigma_{max}$ | $\dfrac{27\,qL^2}{11\,bh^2}$ | 1,05 |
| 36 | $\delta_{max}$ | $1{,}041\,\dfrac{qL^4}{Ebh^3}$ | 2,08 |
| 36 | $\theta$ | $2{,}157\,\dfrac{qL^3}{Ebh^3}$ | 2,91 |
| 37 | Sección de $\sigma_{max}$ | $x=L/3$ | – |
| 37 | $\sigma_{max}$ | $0{,}1386\,\dfrac{qL^2}{d^3}$ | 1,10 |
| 37 | $\delta_{max}$ | $0{,}05486\,\dfrac{qL^4}{Ed^4}$ | 2,38 |
| 37 | $\theta$ | $0{,}1022\,\dfrac{qL^3}{Ed^4}$ | 3,25 |
| 38 | Sección de $\sigma_{max}$ | $x=L/4,\ 3L/4$ | – |
| 38 | $\sigma_{max}$ | $0{,}2500\,\dfrac{qL^2}{bh^2}$ | 1,33 |
| 38 | $\delta_{max}$ | $0{,}03403\,\dfrac{qL^4}{Ebh^3}$ | 1,74 |
| 38 | $\theta_{max}$ | $0{,}1364\,\dfrac{qL^3}{Ebh^3}$ | 2,18 |
| 39 | Sección de $\sigma_{max}$ | $x=L/4,\ 3L/4$ | – |
| 39 | $\sigma_{max}$ | $0{,}3773\,\dfrac{PL}{d^3}$ | 1,19 |
| 39 | $\delta_{max}$ | $0{,}05305\,\dfrac{PL^3}{Ed^4}$ | 2,00 |
| 39 | $\theta_{max}$ | $0{,}2122\,\dfrac{PL^2}{Ed^4}$ | 2,67 |

## 6 Conclusiones

- Cada integración de la cadena $q\to V\to M\to\theta\to w$ introduce una constante que debe fijarse con las condiciones de apoyo.
- Con $EI$ variable, el cambio esencial es dividir $M$ entre $EI(x)$ punto a punto; la regla del trapecio permite resolver el problema con una hoja de cálculo. La corrección $b=\frac1L\int\theta\,dx$ equivale a imponer $w(L)=0$.
- El ejemplo de la viga simplemente apoyada converge a $w_{max}\approx0{,}505$ mm en $x\approx2{,}2$–$2{,}25$ m; debe vigilarse la coherencia de unidades (factor $10^3$ en las columnas de la tabla).
- El método gráfico con escalas conduce a la misma integral, con la condición $E_z=E_xE_ye$.
- En los voladizos, el esfuerzo normal máximo no está en el empotramiento: en el Problema 35 aparece a $3L/4$ y duplica el valor de la viga cilíndrica de referencia; en el Problema 36 aparece a $0{,}4L$ y excede apenas en un 5 % al valor del empotramiento, porque la altura variable acompaña bien al momento flector; y en el Problema 37, con carga triangular, aparece a $L/3$ y supera en un 10 % al de la viga cilíndrica constante.
- En las vigas simplemente apoyadas simétricas el esfuerzo normal máximo no está donde el momento flector es máximo (el centro del claro), sino que se desplaza simétricamente a $L/4$ y $3L/4$: supera en un 33 % (Problema 38) y un 19 % (Problema 39) al valor de las respectivas vigas prismáticas de referencia.
- La deflexión y el giro aumentan mucho más que el esfuerzo (3 y 5 veces en el cono con carga en el extremo, 2,08 y 2,91 veces en la viga rectangular en voladizo, 2,38 y 3,25 veces en el cono con carga triangular, 1,74 y 2,18 veces en la viga rectangular simétrica y 2,00 y 2,67 veces en la viga circular simétrica), lo que muestra que aligerar una viga reduce su peso pero penaliza sobre todo su rigidez.
- El procedimiento de los problemas de sección variable es siempre el mismo y se comprueba con pruebas simples: que el esfuerzo en la sección de dimensión máxima coincida con el de la viga de referencia, que el brazo reproduzca las fórmulas prismáticas conocidas y que las dimensiones de los resultados sean correctas.

## Referencias

1. E. Capcha, *Elementos de sección variable*, Notas de clase, Resistencia de Materiales II, Facultad de Ingeniería Mecánica, Universidad Nacional de Ingeniería, ciclo 2025-I.
2. F. P. Beer, E. R. Johnston Jr., J. T. DeWolf y D. F. Mazurek, *Mechanics of Materials*, McGraw-Hill Education.
3. R. L. Burden y J. D. Faires, *Numerical Analysis*, 9.ª ed. Cengage, 2011.

## A Tabla del ejemplo

Columnas de la tabla del ejemplo en sus unidades originales: $x$ en m, $q$ en kN/m, $V$ en kN, $M$ en kN·m, $h$ en m, $I$ en m⁴; $M/EI$, $\theta'$, $w'$, $\theta$ y $w$ en las unidades mixtas descritas en la sección 5.1. Aquí $\theta'$ y $w'$ son el giro y la deflexión provisionales (con $\theta_0=0$), y $\theta$ y $w$ los valores corregidos.

**Tabla 11:** Tabla del ejemplo ($n=40$ tramos de $\Delta x=0{,}125$ m)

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