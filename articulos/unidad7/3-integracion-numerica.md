> **Resumen.** Se formula la discretización del eje de la viga mediante la regla del trapecio para integrar sucesivamente la carga $q(x)$, el cortante $V(x)$, el momento $M(x)$, el momento reducido $M(x)/EI(x)$, el giro $\theta(x)$ y la deflexión $w(x)$. Se deduce además el método de corrección de áreas para hallar el giro inicial $\theta_0 = -b$ en vigas simplemente apoyadas y se incluye una guía práctica de unidades y precisión.

## 1. Recurrencias mediante la regla del trapecio

Cuando $I(x)$ tiene una expresión compleja o proviene de datos tabulados, se discretiza el eje de la viga en $n+1$ nodos $x_0 < x_1 < \cdots < x_n$ (habitualmente equiespaciados con paso $\Delta x = L/n$) y se aplica la regla del trapecio en cada subintervalo $[x_{i-1}, x_i]$, para $i = 1, \dots, n$.

Cálculo del diagrama de fuerzas cortantes a partir del diagrama de cargas:

$$V_i=V_{i-1}-0{,}5\,(q_i+q_{i-1})(x_i-x_{i-1}) \tag{13}$$

Cálculo del diagrama de momentos flectores a partir del diagrama de fuerzas cortantes:

$$M_i=M_{i-1}+0{,}5\,(V_i+V_{i-1})(x_i-x_{i-1}) \tag{14}$$

Cálculo de los giros a partir del diagrama de momentos flectores reducidos:

$$\theta_i=\theta_{i-1}+0{,}5\left[\left(\frac{M}{EI}\right)_i+\left(\frac{M}{EI}\right)_{i-1}\right](x_i-x_{i-1}) \tag{15}$$

Cálculo de las deflexiones a partir del diagrama de giros obtenidos previamente:

$$w_i=w_{i-1}+0{,}5\,(\theta_i+\theta_{i-1})(x_i-x_{i-1}) \tag{16}$$

> **Comentario sobre signos y condiciones iniciales.** Como $V = -\int q\,dx$, en la ecuación (13) el área del trapecio de carga entra con signo **menos**. En una viga simplemente apoyada, el valor inicial $V_0$ (reacción en el apoyo izquierdo) se obtiene imponiendo que el momento flector en el apoyo derecho sea nulo ($M_n = 0$): si se integra primero un cortante provisional $V'_i$ partiendo de $V'_0 = 0$ y su momento asociado $M'_i$ partiendo de $M'_0 = 0$, entonces $V_0 = -M'_n / L$. El índice $i$ arranca siempre en $1$, pues el nodo $i = 0$ corresponde a las condiciones iniciales.

## 2. Determinación del giro inicial ($\theta_0$)

En una viga simplemente apoyada, el cálculo de los giros requiere determinar el giro inicial $\theta_0 = \theta(0)$ en el apoyo izquierdo; este deberá ser calculado considerando que el eje $x$ debe dividir por la mitad el diagrama de deflexiones (es decir, asegurando que la deflexión vuelva a ser cero en el apoyo derecho, $w(L) = 0$).

En la Fig. 1 se observa que el diagrama de giros provisionales $\theta'(x)$ parte inicialmente en cero ($\theta'_0 = 0$), algo que es un error físico, pues se sabe que bajo cargas hacia abajo el giro en el apoyo izquierdo es negativo y diferente de cero. La posición del nuevo eje $x$ debe ubicarse a una distancia $b$ por encima del eje provisional de tal forma que el área bajo la curva de giro $A_1$ y el área sobre ella $A_2$ tengan la misma magnitud.

El área del rectángulo de altura $b$ y base $L$ es igual a la suma $A_1 + A_3$ y, dado que $A_1 = A_2$, el área de este rectángulo es igual a $A_2 + A_3$, es decir, el área total debajo de la curva de giros provisionales $\theta'(x)$:

$$bL=\int_0^L \theta'\,dx \tag{17}$$

A partir de esto, se obtiene el desplazamiento vertical $b$ del eje dividiendo entre la longitud $L$:

$$b=\frac{\int_0^L \theta'\,dx}{L}=\frac{w'(L)}{L} \tag{18}$$

> **Comentario geométrico.** Como $w'(L) = \int_0^L \theta'\,dx$ es precisamente el último valor de la columna de deflexiones provisionales, no hace falta integrar nada adicional para hallar $b$: basta dividir el valor final $w'_n$ entre la luz $L$. Al fijar $\theta_0 = -b$, el giro corregido es $\theta_i = \theta'_i - b$ y la deflexión corregida es $w_i = w'_i - b\,x_i$, lo que garantiza automáticamente que $w_0 = 0$ y $w_n = 0$.

<script type="text/tikz">
\begin{tikzpicture}[x=1.4cm,y=0.7cm,>=stealth]
\draw[->] (0,0)--(5.4,0) node[right]{$x$ (m)};
\draw[->] (0,0)--(0,7.4) node[above]{$\theta'\ (\times10^{-7})$ (unidades de la tabla)};
\foreach \x in {0,1,2,3,4,5}{\draw (\x,0.08)--(\x,-0.08) node[below,font=\scriptsize]{\x};}
\foreach \y in {0,1,2,3,4,5,6,7}{\draw (0.05,\y)--(-0.05,\y) node[left,font=\scriptsize]{\y};}
\draw[thick,blue] plot[smooth] coordinates {(0,0)(0.5,0.4663)(1,1.447)(1.5,2.566)(2,3.645)(2.5,4.598)(3,5.386)(3.5,5.995)(4,6.423)(4.5,6.673)(5,6.755)};
\draw[dashed,red] (0,3.7)--(5,3.7);
\draw[<->,red] (-0.35,0)--(-0.35,3.7) node[midway,left]{$b$};
\node[red,font=\small] at (4.0,4.1) {nuevo eje $x$ (a $b$ del origen)};
\node at (1.1,0.6) {$A_1$}; \node at (1.1,3.1) {$A_2$}; \node at (3.9,2.0) {$A_3$};
\end{tikzpicture}
</script>

Figura 1: Diagrama de áreas para el giro inicial (curva provisional $\theta'$ del ejemplo numérico).

## 3. Algoritmo completo paso a paso

Para programar el método en una hoja de cálculo (Excel) o en Python/MATLAB para una viga simplemente apoyada:

1. Discretizar $x_0, x_1, \dots, x_n$ con paso $\Delta x = L/n$ y evaluar $q_i = q(x_i)$ e $I_i = I(x_i)$ en cada nodo.
2. Calcular el cortante y momento provisionales ($V'_0 = 0, M'_0 = 0$) aplicando (13) y (14).
3. Obtener la reacción inicial $V_0 = -M'_n / L$ y corregir: $V_i = V'_i + V_0$ y $M_i = M'_i + V_0\,x_i$.
4. Evaluar el momento reducido $(M/EI)_i = M_i / (E\,I_i)$ e integrar con $\theta'_0 = 0$ y $w'_0 = 0$ usando (15) y (16).
5. Calcular $b = w'_n / L$ y obtener los valores reales: $\theta_i = \theta'_i - b$ y $w_i = w'_i - b\,x_i$.
6. Localizar el máximo de $|w_i|$, que ocurre en el nodo (o por interpolación lineal entre dos nodos consecutivos) donde $\theta_i$ cambia de signo ($\theta = 0$).

## 4. Control de unidades y precisión del método

Un error muy habitual al tabular la integración numérica es mezclar kilonewtons ($\text{kN}$) en los momentos con pascales ($\text{N/m}^2$) en el módulo de elasticidad $E$. La Tabla 1 resume los factores de escala necesarios para obtener resultados directos en radianes y milímetros.

**Tabla 1:** Coherencia de unidades en las columnas de integración numérica

| Si $q$ está en | Si $x, h$ están en | Si $M$ resulta en | Si $E$ se ingresa en | Factor para $\theta$ en $\text{rad}$ | Factor para $w$ en $\text{mm}$ |
|---|---|---|---|---|---|
| $\text{kN/m}$ | $\text{m}$ | $\text{kN}\cdot\text{m}$ | $\text{Pa}$ ($\text{N/m}^2$, ej. $200\times 10^9$) | $\times 10^3$ | $\times 10^6$ |
| $\text{kN/m}$ | $\text{m}$ | $\text{kN}\cdot\text{m}$ | $\text{kPa}$ ($\text{kN/m}^2$, ej. $200\times 10^6$) | $\times 1$ (directo) | $\times 10^3$ |
| $\text{N/m}$ | $\text{m}$ | $\text{N}\cdot\text{m}$ | $\text{Pa}$ ($\text{N/m}^2$, ej. $200\times 10^9$) | $\times 1$ (directo) | $\times 10^3$ |

> **Comentario sobre el error de discretización.** La regla del trapecio tiene un error global de orden $\mathcal{O}(\Delta x^2)$: si se duplica el número de tramos $n$ (reduciendo $\Delta x$ a la mitad), el error numérico se divide entre 4. En la práctica de ingeniería, dividir la luz en $n = 20$ a $40$ tramos ofrece una precisión superior al $99{,}9\,\%$.