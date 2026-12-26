# JVM / ASM / Mixin 实验室

从零实现的研究线：在浏览器里解析并执行 Java 17 class 文件，接入 ASM 做字节码变换，
用注解驱动 Mixin 注入，并把 Java 侧 LWJGL 调用桥接到 WebGL。

站点入口：`/#/lab`（导航页脚「实验室」）。
实验室服务：`python -m http.server 5193 --directory shots/jvm-lab`
实验室首页：`http://localhost:5193/index.html`

## 已实现

### JVM
- class 文件解析：常量池、字段、方法、Code、异常表、BootstrapMethods、注解、Signature、InnerClasses
- 解释器：整数/长整/浮点/双精度运算、对象、数组、分支、switch、异常、invokedynamic 字符串拼接
- 对象模型：字段默认值、继承字段、构造器分派、接口默认方法、枚举
- 类初始化 `<clinit>`、懒加载、`defineClass`
- JDK 类库按需加载（`jdk/classes`）
- 原生桥：String/StringBuilder、集合、反射、Unsafe、资源流、Math、System

### 反射 / 元数据
- Class / Method / Field / Constructor
- 注解、枚举、泛型签名、内部类
- Class 对象规范化、`getModule` / `ServiceLoader` 的最小垫片

### ASM / Mixin
- ASM 9.8 生成、读取、方法体变换
- `ClassReader.SKIP_FRAMES` + `ClassWriter.COMPUTE_MAXS`
- HEAD / RETURN 注入、cancellable 分支
- `@Mixin` / `@Inject` 注解驱动
- SRG ↔ 官方名回退，`1.20.1.tsrg` → `srg-map.json`（7436 类 / 48575 方法 / 32126 字段）

### 渲染
- Java → LWJGL GL11/GL15/GL20 → WebGL
- shader / program / VBO / EBO / uniform mat4 / 纹理
- PNG 字节 → Blob → ImageBitmap → texture
- FloatBuffer / ByteBuffer 伪实现、旋转矩阵

## 目录

```
shots/jvm-lab/
  jvm.js             class 解析器
  vm2.js             解释器 + 原生桥
  jdk/classes        OpenJDK 17 java.base 解压
  asm/               ASM 9.8
  mixin/             sponge-mixin 0.8.5
  srg-map.json       tsrg 映射
  *.html             18 个实验页
  run-*.mjs          Node 端夹具
```

## 边界

- 真实 Mixin 0.8.5 能加载到 `ServiceLoader`，随后卡在 `ConcurrentHashMap` 的并发语义。
- 完整 Forge 还需要模块系统、ModLauncher / LaunchWrapper、Minecraft 类、GLFW、线程与文件系统。
- 实验室页面依赖本地 5193 服务，公网部署不可直接访问。

## 结论

- 语言层、ASM、Mixin 注入、Java→WebGL 渲染均已验证可行。
- 完整跑 Forge 仍是长期工程；可玩方案仍是云端真客户端 + 串流，或继续 3jsmc 部分客户端。
