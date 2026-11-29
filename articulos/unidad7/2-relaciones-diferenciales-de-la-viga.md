> **Resumen.** Se deducen las ecuaciones diferenciales que vinculan la carga distribuida $q(x)$, la fuerza cortante $V(x)$, el momento flector $M(x)$, la curvatura $M(x)/EI(x)$, el giro $\theta(x)$ y la deflexión $w(x)$ en vigas de sección variable bajo las hipótesis de Euler–Bernoulli, junto con las condiciones de contorno necesarias para fijar las constantes de integración.

## 1. Cadena diferencial carga–cortante–momento–giro–deflexión

Las relaciones diferenciales entre las fuerzas internas de una viga, como las cortantes y los momentos flectores, y las cargas distribuidas sobre ella se pueden establecer mediante el equilibrio de un elemento diferencial de longitud $dx$. Para las fuerzas cortantes y las cargas distribuidas:

$$\frac{dV}{dx}=-q \tag{1}$$

$$V=-\int q\,dx+V_0 \tag{2}$$

Mientras que, en el caso de los momentos flectores, la relación se vincula con las fuerzas cortantes:

$$\frac{dM}{dx}=V \tag{3}$$

$$M=\int V\,dx+M_0 \tag{4}$$

Estas expresiones muestran que es posible obtener las fuerzas cortantes a partir del diagrama de cargas distribuidas por integración, mientras que los momentos flectores se obtienen integrando directamente el diagrama de fuerzas cortantes.

> **Comentario sobre convención de signos.** En las ecuaciones (1) y (2), una carga distribuida $q(x)$ positiva actúa hacia abajo, lo que produce una pendiente negativa en el diagrama de fuerza cortante ($dV/dx = -q$). Asimismo, una deflexión $w(x)$ positiva se mide en el sentido de la curvatura asociada a $M/EI$.

De la teoría de vigas se sabe que la ecuación diferencial que liga la deflexión $w$ con la carga uniformemente distribuida es

$$\frac{d^4w}{dx^4}=-\frac{q}{EI} \tag{5}$$

Si la rigidez flexional es constante, es posible integrar solo la distribución de cargas y obtener las fuerzas cortantes dentro del elemento:

$$\frac{d^3w}{dx^3}=-\frac{1}{EI}\int q\,dx+\frac{V_0}{EI} \tag{6}$$

$$V=EI\frac{d^3w}{dx^3}=-\int q\,dx+V_0 \tag{7}$$

De forma análoga, se integran las cortantes para obtener el diagrama de momentos flectores:

$$EI\frac{d^3w}{dx^3}=V;\qquad M=EI\frac{d^2w}{dx^2}=\int V\,dx+M_0 \tag{8}$$

> **Comentario crítico sobre $EI(x)$ variable.** Las ecuaciones (5) a (8) son válidas únicamente cuando $EI$ es constante, pues permiten sacar $EI$ fuera de las derivadas. Cuando la sección varía con $x$, la ecuación general de equilibrio es $\dfrac{d^2}{dx^2}\!\left(EI(x)\dfrac{d^2w}{dx^2}\right) = -q(x)$. Sin embargo, en vigas isostáticas $V(x)$ y $M(x)$ dependen solo del equilibrio estático (ecuaciones 1 a 4), por lo que el efecto de la sección variable entra recién al dividir $M(x)$ entre $EI(x)$.

## 2. Diagrama de momentos reducidos, giros y deflexiones

Una vez obtenido el diagrama de momentos flectores, se establece una relación entre las curvaturas, los momentos flectores y la rigidez a la flexión. Esta relación se fundamenta en las hipótesis de Euler–Bernoulli (las secciones planas y perpendiculares al eje antes de la deformación permanecen planas y perpendiculares después de ella) y da lugar al denominado **diagrama de momentos reducidos** $M(x)/EI(x)$.

Al integrar la distribución de momentos reducidos a lo largo del eje se determinan los giros:

$$\frac{d^2w}{dx^2}=\frac{M}{EI} \tag{9}$$

$$\frac{dw}{dx}=\int \frac{M}{EI}\,dx+\theta_0 \tag{10}$$

Finalmente, la deflexión en cada sección se obtiene integrando la ecuación de los giros:

$$\frac{dw}{dx}=\theta \tag{11}$$

$$w=\int \theta\,dx+w_0 \tag{12}$$

> **Comentario sobre la analogía de la viga conjugada.** Integrar dos veces el diagrama de momentos reducidos $M(x)/EI(x)$ (ecuaciones 10 y 12) equivale exactamente a calcular el cortante y el momento flector en una *viga conjugada* ficticia cargada con una distribución igual a $M(x)/EI(x)$. Por eso, el giro máximo ocurre en los apoyos (donde el cortante conjugado es máximo) y la deflexión máxima ocurre donde $\theta(x) = 0$ (donde el momento conjugado es máximo).

## 3. Constantes de integración y condiciones de borde

Cada paso de integración en la cadena $q \to V \to M \to \theta \to w$ introduce una constante arbitraria ($V_0, M_0, \theta_0, w_0$) que representa el valor de la magnitud en el origen $x = 0$ y debe determinarse imponiendo las condiciones físicas de apoyo en los extremos de la viga.

**Tabla 1:** Constantes de integración y condiciones de contorno que las fijan

| Constante | Viga simplemente apoyada ($x=0$ y $x=L$) | Voladizo empotrado en $x=0$ (libre en $x=L$) | Viga empotrada en $x=0$ y apoyada en $x=L$ | Viga doblemente empotrada ($x=0$ y $x=L$) |
|---|---|---|---|---|
| $V_0 = V(0)$ | $M(L) = 0$ (tras integrar $V$) | $V(L) = 0$ | Hiperestática: se fija con $w(L)=0$ | Hiperestática: se fija con $\theta(L)=0$ y $w(L)=0$ |
| $M_0 = M(0)$ | $M(0) = 0 \implies M_0 = 0$ | $M(L) = 0$ | Hiperestática: se fija con $\theta(L)=0$ | Hiperestática: se fija con $\theta(L)=0$ y $w(L)=0$ |
| $\theta_0 = \theta(0)$ | $w(L) = 0 \implies \theta_0 = -\dfrac{1}{L}\displaystyle\int_0^L \theta'\,dx$ | $\theta(0) = 0 \implies \theta_0 = 0$ | $\theta(0) = 0 \implies \theta_0 = 0$ | $\theta(0) = 0 \implies \theta_0 = 0$ |
| $w_0 = w(0)$ | $w(0) = 0 \implies w_0 = 0$ | $w(0) = 0 \implies w_0 = 0$ | $w(0) = 0 \implies w_0 = 0$ | $w(0) = 0 \implies w_0 = 0$ |