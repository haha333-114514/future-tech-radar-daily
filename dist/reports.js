window.DAILY_REPORTS = [
{
  "date": "2026-12-26",
  "label": "DEC 26",
  "pulse": "大图能不能跑，先看服务端是否接受这个尺寸，再看每张卡能否容纳计算峰值。stable-diffusion.cpp 今天分别给出了检查工具。",
  "metrics": [
    {
      "label": "今日条目",
      "value": "3"
    },
    {
      "label": "本地可部署",
      "value": "3"
    },
    {
      "label": "具身进展",
      "value": "0"
    },
    {
      "label": "FPGA / EDA",
      "value": "1"
    }
  ],
  "items": [
    {
      "category": "图像生成 / 显存估算",
      "level": "DEC 26 · 今日合入",
      "title": "stable-diffusion.cpp｜用 --dry-run 预估多卡负载",
      "summary": "继上期权重预读优化后，新的 auto-fit 在推理前构建并测量计算图，估算组件权重和计算峰值，计入仍在使用的缓存，辅助决定组件放在哪张卡上。",
      "why": "适合显存大小不一的多卡工作站。使用含该提交的构建，保留目标模型、分辨率和批量参数，追加 --dry-run。先找余量最小的卡，再试跑一张。",
      "source": "https://github.com/leejet/stable-diffusion.cpp/pull/2748",
      "meta": [
        "多 GPU",
        "推理前估算",
        "未独立实测"
      ]
    },
    {
      "category": "图像生成 / 服务端尺寸限制",
      "level": "DEC 26 · 今日合入",
      "title": "sd-server｜可按总像素限制生成尺寸",
      "summary": "此前单边限 4096 像素，宽幅图即使总量相近也会被拒。新增 --max-generation-pixels，可按服务容量设置像素上限。",
      "why": "适合自建图像或视频生成服务。5472×3072 共 16809984 像素，比 4096² 多 32768。需要该宽幅时，要用实际乘积核对配置，并另外验证显存。",
      "source": "https://github.com/leejet/stable-diffusion.cpp/pull/2707",
      "meta": [
        "服务端配置",
        "宽幅图像",
        "MiniMax H3"
      ]
    },
    {
      "category": "FPGA / Intel ALM 综合",
      "level": "DEC 25 · 非今日发布",
      "title": "Yosys｜Intel ALM 同步置位与复位映射引入扇出门槛",
      "summary": "与此前的 Xilinx DSP 修复不同，这次改动针对 synth_intel_alm。每个 LAB 只能共享一路同步置位或复位信号，少数触发器独占它会限制布局。新门槛为 8。",
      "why": "适合使用 Intel ALM 的 RTL 开发者。可构造扇出为 7 和 8 的寄存器组，固定器件、时钟约束和布局种子，比较改动前后的 LAB 占用与时序余量。没有可引用的板级提频数据。",
      "source": "https://github.com/YosysHQ/yosys/pull/6732",
      "meta": [
        "12 月 25 日",
        "同步 SR",
        "未上板"
      ]
    }
  ],
  "deepDive": {
    "title": "两张卡的显存加起来够，为什么仍可能失败？",
    "text": "权重分到两张卡后，中间张量和缓存仍可能集中在其中一张。建议先按目标尺寸预估，记下每张卡的峰值，再只改分辨率做第二次估算。若某张卡的需求增长特别快，就从较低分辨率开始实测，同时记录空闲显存和实际峰值，给后台程序留出空间。",
    "source": "https://github.com/leejet/stable-diffusion.cpp/pull/2748"
  },
  "noise": "判断：服务端接受请求只说明尺寸通过检查。总像素接近的两个任务，模型、批量或帧数不同，显存需求仍可能相差很大。"
},

{
  "date": "2026-12-25",
  "label": "DEC 25",
  "pulse": "已有 Trellis2 工作流可以试新的图像转 3D 模型。手机端跑长上下文时，值得先核对 GPU 和 CPU 的计算结果。",
  "metrics": [
    {
      "label": "今日条目",
      "value": "3"
    },
    {
      "label": "本地可部署",
      "value": "3"
    },
    {
      "label": "具身进展",
      "value": "0"
    },
    {
      "label": "FPGA / EDA",
      "value": "0"
    }
  ],
  "items": [
    {
      "category": "图像转 3D / Trellis2",
      "level": "DEC 24 · 非今日发布",
      "title": "ComfyUI｜已有 Trellis2 节点接入 SDForcer",
      "summary": "继此前的采样缓存更新后，ComfyUI 新增基于 TRELLIS.2 和 Pixal3D 的图像转 3D 路径。形状生成阶段通过 ml_adapter 识别模型，每阶段计算一次多层 DINOv3 特征和体素可见性。",
      "why": "适合已有 Trellis2 环境的用户。需要包含该提交的版本和对应模型权重。建议用带把手的杯子对比空洞和背面结构，最低显存与权重授权未核实。",
      "source": "https://github.com/Comfy-Org/ComfyUI/pull/18610",
      "meta": [
        "北京时间 12 月 24 日",
        "单图建模",
        "未实测"
      ]
    },
    {
      "category": "本地 LLM 推理 / MoE 加载",
      "level": "DEC 24 · 非今日发布",
      "title": "llama.cpp｜专家留在主机内存时跳过启动全文件预读",
      "summary": "混合部署时，GPU 承担部分计算，路由专家仍放在主机内存。新改动在这种配置下跳过启动时的整文件 mmap 预取。",
      "why": "适合用 -cmoe 或 -ncmoe 分配专家的桌面用户。需更新 llama.cpp 并启用内存映射。对比冷启动和首个请求，观察读盘是否推迟到生成阶段。",
      "source": "https://github.com/ggml-org/llama.cpp/pull/35518",
      "meta": [
        "北京时间 12 月 24 日",
        "CPU + GPU",
        "按需加载"
      ]
    },
    {
      "category": "移动推理 / Vulkan 注意力",
      "level": "DEC 24 · 非今日发布",
      "title": "llama.cpp｜修正高通安卓驱动上的大头维度计算偏差",
      "summary": "此前报道的是 OpenCL 加速。这次作者在 Galaxy S25 Ultra 上用 55 个查询 token、9216 个 KV 位置测试，发现 Vulkan 标量 Flash Attention 与 CPU 结果不符。将工作组限制为四行后该用例通过。",
      "why": "适合在高通安卓手机上运行 Vulkan 后端的开发者。限制针对任一头维度超过 128 的相关标量路径。建议升级后复跑原始用例，其他设备仍需验证。",
      "source": "https://github.com/ggml-org/llama.cpp/pull/34727",
      "meta": [
        "北京时间 12 月 24 日",
        "Android",
        "作者测试"
      ]
    }
  ],
  "deepDive": {
    "title": "跳过预读，究竟省了多少等待？",
    "text": "整文件预取会提前请求模型文件中的页面，即使首轮只用到部分专家。跳过预取可减少启动阶段的读取，但访问未驻留的专家仍可能触发读盘。固定模型、专家分配与提示词，分别记录进程启动到服务就绪、请求到首字、前 128 个 token 总耗时。再换话题复测，区分文件缓存命中与新专家被调入的影响。",
    "source": "https://github.com/ggml-org/llama.cpp/pull/35518"
  },
  "noise": "判断：服务更早就绪可能只是把等待移到了第一次请求。只有同时测首字时间和后续生成速度，才能判断交互体验是否改善。"
},

{
  "date": "2026-12-23",
  "label": "DEC 23",
  "pulse": "AMD 本地生图有两处值得分开测的变化。一处缩短权重读取和上传之间的等待，另一处减少生成时的中间数据读写。",
  "metrics": [
    {
      "label": "今日条目",
      "value": "3"
    },
    {
      "label": "本地可部署",
      "value": "3"
    },
    {
      "label": "具身进展",
      "value": "1"
    },
    {
      "label": "FPGA / EDA",
      "value": "0"
    }
  ],
  "items": [
    {
      "category": "图像生成 / Vulkan 算子融合",
      "level": "DEC 23 · 今日合入",
      "title": "stable-diffusion.cpp｜MiniMax H3 减少中间投影写回",
      "summary": "继 21 日的 HIP 注意力改动后，今天的 AMD Vulkan 路径将打包的 SwiGLU 融入 BF16 协作矩阵内核。兼容设备上的 RMSNorm 融合也扩展到 5376 列输入。",
      "why": "适合用 Radeon 跑 MiniMax H3 的用户。需要包含此提交的 Vulkan 构建，并确认驱动支持对应矩阵运算。未核实统一显存下限或整图提速幅度。",
      "source": "https://github.com/leejet/stable-diffusion.cpp/pull/2688",
      "meta": [
        "北京时间 12 月 23 日",
        "AMD Vulkan",
        "未独立测速"
      ]
    },
    {
      "category": "模型加载 / 权重预读",
      "level": "DEC 23 · 今日合入",
      "title": "stable-diffusion.cpp｜多线程分段读取改用独立文件流",
      "summary": "单线程仍使用 mmap。AMD Vulkan 有可复用主机缓冲区时，启动阶段最多额外预读两个流式批次，让读取与上传更好地重叠。",
      "why": "适合频繁切换模型的桌面用户。更新后用相同硬盘和权重测试首次加载耗时与内存峰值，单独记录重复加载结果。",
      "source": "https://github.com/leejet/stable-diffusion.cpp/pull/2687",
      "meta": [
        "北京时间 12 月 23 日",
        "主机内存",
        "磁盘 I/O"
      ]
    },
    {
      "category": "具身智能 / 材料随机化",
      "level": "DEC 22 · 非今日发布",
      "title": "Isaac Lab｜每个仿真环境单独抽取材料参数",
      "summary": "Newton 后端新增 randomize_mpm_material 事件，为每个环境中的 MPMObject 抽取一次材料参数，可用来比较不同沙土条件下同一动作的效果。",
      "why": "适合做颗粒材料交互的仿真研究者。需配置 Isaac Lab、Newton 和 MPM 场景。此次公开的是代码，未核实配套权重、数据集、指定机器人、传感器或最低算力，也没有据此认定真机有效。",
      "source": "https://github.com/isaac-sim/IsaacLab/pull/9647",
      "meta": [
        "仅仿真",
        "Newton",
        "非今日发布"
      ]
    }
  ],
  "deepDive": {
    "title": "怎么判断首图变快究竟快在哪里？",
    "text": "预读影响权重进入显存前的等待，算子融合则省去部分中间结果写回。建议对比两项提交之前、仅含预读改动、再加入融合的三个版本。固定驱动、权重、种子和分辨率，分别记录启动到模型就绪、首图耗时和后续五张图的中位耗时。每次都注明系统文件缓存状态，重启进程并不会清空系统缓存。",
    "source": "https://github.com/leejet/stable-diffusion.cpp/pull/2687"
  },
  "noise": "判断：首张图更快，不能直接推断批量出图吞吐也提高。模型常驻显存时，加载优化能节省的时间会被多张图分摊。"
},

{
  "date": "2026-12-22",
  "label": "DEC 22",
  "pulse": "ComfyUI 尝试预测跳过的采样步骤，Yosys 修复两种容易被普通测试漏掉的综合边界情况。",
  "metrics": [
    {
      "label": "今日条目",
      "value": "3"
    },
    {
      "label": "本地可部署",
      "value": "3"
    },
    {
      "label": "具身进展",
      "value": "0"
    },
    {
      "label": "FPGA / EDA",
      "value": "2"
    }
  ],
  "items": [
    {
      "category": "图像生成 / 采样缓存",
      "level": "DEC 22 · 今日合入",
      "title": "ComfyUI｜ForecastCache 用近期结果预测跳步输出",
      "summary": "继此前的卷积优化后，今天新增实验节点 ForecastCache。它沿用 EasyCache 的跳步判断，利用最近几个实际计算步骤预测输出，目标是减少细节损失。",
      "why": "适合已经在本机用 EasyCache 的用户。需包含本次提交的 ComfyUI 版本，建议复制现有工作流测试。没有统一显存门槛或可保证的加速比。",
      "source": "https://github.com/Comfy-Org/ComfyUI/pull/18626",
      "meta": [
        "实验节点",
        "本地工作流",
        "未独立测速"
      ]
    },
    {
      "category": "FPGA / Xilinx DSP 寄存器",
      "level": "DEC 22 · 今日合入",
      "title": "Yosys｜避免重复占用 DSP 的 AREG",
      "summary": "上次关注 Verific 内存寻址，这次修正 xilinx_dsp 的寄存器打包。若 DSP 的 A 输入寄存器已使用，工具不再向该位置打包另一个寄存器。",
      "why": "适合 Xilinx 流水乘法器设计。用含修复的 Yosys 跑 synth_xilinx，比较前后网表的 AREG 配置与逐拍输出。没有可引用的板级频率或资源收益。",
      "source": "https://github.com/YosysHQ/yosys/pull/6708",
      "meta": [
        "Xilinx",
        "综合正确性",
        "未上板"
      ]
    },
    {
      "category": "Verilog / 动态位选",
      "level": "DEC 22 · 今日合入",
      "title": "Yosys｜拼接赋值同时写索引和数据时避免漏写",
      "summary": "前端修复左值拼接中的动态选择。例如 {v[idx], idx} = x，若拆分后先改写 idx，另一处写入就可能落到错误的位置。",
      "why": "适合维护参数化 RTL 的团队。使用包含修复的 Yosys，无需开发板。让新旧索引分别落在向量两端，用 RTL 仿真对照综合网表，检查两个目标位。",
      "source": "https://github.com/YosysHQ/yosys/pull/6302",
      "meta": [
        "AST",
        "拼接左值",
        "仿真回归"
      ]
    }
  ],
  "deepDive": {
    "title": "ForecastCache 保住了哪些细节？",
    "text": "EasyCache 在跳步时复用上次输出的变化量，ForecastCache 则根据多个已算步骤预测输出。建议在同一模型、种子和采样器下，分别关闭缓存、开启 EasyCache、开启 ForecastCache。保持两种缓存的跳步设置一致，预热后记录总耗时及实际跳步数，再对照无缓存图中的细字、发丝和重复纹理。变化突然加快时，近期趋势可能失准。",
    "source": "https://github.com/Comfy-Org/ComfyUI/pull/18626"
  },
  "noise": "判断：预测更复杂并不保证出图更快。若跳步数相近，优先看同等耗时下能否稳定保留细节，别只比较一张样图。"
},

{
  "date": "2026-12-21",
  "label": "DEC 21",
  "pulse": "AMD 显卡和手机 GPU 都在用低精度注意力加速，先查硬件代际和模型形状，再看速度。",
  "metrics": [
    {
      "label": "今日条目",
      "value": "3"
    },
    {
      "label": "本地可部署",
      "value": "3"
    },
    {
      "label": "具身进展",
      "value": "0"
    },
    {
      "label": "FPGA / EDA",
      "value": "0"
    }
  ],
  "items": [
    {
      "category": "图像生成 / HIP 注意力",
      "level": "DEC 20 · 非今日发布",
      "title": "stable-diffusion.cpp｜AMD RDNA 新增原生低精度注意力",
      "summary": "继此前的模型下载改动后，这次 HIP 后端新增基于 wave32 WMMA 的内核。RDNA 3、3.5 和 4 支持 SageAttention1 和 INT8 注意力，RDNA 4 还支持基于 FP8 的 SageAttention2。",
      "why": "适合 Radeon 本地生图用户。需包含此次提交的 HIP 构建及兼容驱动。先核对显卡架构，项目未给出适用于全部模型的显存门槛。",
      "source": "https://github.com/leejet/stable-diffusion.cpp/pull/2673",
      "meta": [
        "北京时间 12 月 20 日",
        "HIP",
        "未独立测速"
      ]
    },
    {
      "category": "本地 LLM 推理 / Adreno OpenCL",
      "level": "DEC 21 · 今日合入",
      "title": "llama.cpp｜Adreno 850 为 512 维注意力头新增 INT8 打分",
      "summary": "在此前 A8X 优化基础上，新增针对 FP16 K/V、头维度 512 的打分内核，覆盖 Gemma 4 E4B 的全局注意力层。头维度 256 时也能共享部分打分计算。",
      "why": "适合有 Adreno 850 和 OpenCL 环境的手机开发者。需更新对应后端。K/V 仍为半精度，不能按 INT8 缓存估算内存。",
      "source": "https://github.com/ggml-org/llama.cpp/pull/35324",
      "meta": [
        "12 月 21 日",
        "OpenCL",
        "特定头维度"
      ]
    },
    {
      "category": "图像生成 / 服务就绪检测",
      "level": "DEC 20 · 非今日发布",
      "title": "stable-diffusion.cpp｜可先加载模型再监听端口",
      "summary": "启用 --eager-load 后，启动模型加载成功才开始监听，失败则退出。默认按需加载保持不变。",
      "why": "适合用网关调用本地生图服务的人。轮询 /sdcpp/v1/capabilities 时需给冷启动留足时间，并检查一次加载失败时的退出与重启行为。",
      "source": "https://github.com/leejet/stable-diffusion.cpp/pull/2672",
      "meta": [
        "北京时间 12 月 20 日",
        "可选启动参数",
        "需配置启动模型"
      ]
    }
  ],
  "deepDive": {
    "title": "在 Radeon 上，怎样判断低精度注意力值不值得开？",
    "text": "这些内核改变注意力计算的精度与执行方式，模型权重可以保持不变。建议固定模型、种子、采样器与步数，分别测常用分辨率和高分辨率。先确认实际使用的内核，再预热并各跑五次，记录中位耗时、显存峰值，放大比较小字和细线。若瓶颈在解码，注意力加速对总耗时的帮助可能有限。",
    "source": "https://github.com/leejet/stable-diffusion.cpp/pull/2673"
  },
  "noise": "判断：看到 INT8 就预期内存减半，容易高估收益。Adreno 这次优化的是打分环节，长上下文仍需单独测缓存占用。"
},

{
  "date": "2026-12-20",
  "label": "DEC 20",
  "pulse": "同一套代码，换一张显卡或换一种 RAM 布局，速度和结果都值得重测。",
  "metrics": [
    {
      "label": "今日条目",
      "value": "2"
    },
    {
      "label": "本地可部署",
      "value": "2"
    },
    {
      "label": "具身进展",
      "value": "0"
    },
    {
      "label": "FPGA / EDA",
      "value": "1"
    }
  ],
  "items": [
    {
      "category": "图像生成 / 卷积加速",
      "level": "DEC 20 · 今日合入",
      "title": "ComfyUI｜满足条件时改走 conv2d",
      "summary": "继上期网格显存优化后，这次把二维卷积路径扩展到所有 GPU。作者报告 AMD 和部分 NVIDIA GPU 更快。",
      "why": "适合本地出图用户。需包含该提交的版本，先用原有显卡和工作流对照。未给出统一显存下限或整图加速比。",
      "source": "https://github.com/Comfy-Org/ComfyUI/pull/18594",
      "meta": [
        "12 月 20 日",
        "GPU 算子",
        "未独立测速"
      ]
    },
    {
      "category": "FPGA / RAM 寻址",
      "level": "DEC 19 · 非今日发布",
      "title": "Yosys｜修复 Verific 导入宽 RAM 端口时的地址计算",
      "summary": "上期关注 DSP 回绕，这次修复存储字跨越维度边界时的寻址问题。",
      "why": "适合使用 Verific 前端的 RTL 团队。需要具备该前端的构建及授权，普通开源前端不能直接复现。建议在维度交界处交替写入不同数据，再比较综合前后读回值。",
      "source": "https://github.com/YosysHQ/yosys/pull/6633",
      "meta": [
        "北京时间 12 月 19 日",
        "综合正确性",
        "未提供时序或资源数据"
      ]
    }
  ],
  "deepDive": {
    "title": "为什么卷积更快，整张图却未必更快？",
    "text": "ComfyUI 在条件允许时选用二维卷积，收益取决于显卡后端与实际命中次数。假设该算子占总耗时两成，即使耗时减半，整图也只省一成。建议固定模型、种子、分辨率和驱动，预热后各跑五次，对比中位耗时、峰值显存和输出差异。",
    "source": "https://github.com/Comfy-Org/ComfyUI/pull/18594"
  },
  "noise": "判断：所有 GPU 都能参与路径选择，不代表每张卡都提速。没有同一工作流的端到端数据，暂不建议为了这项改动换卡。"
},

  {
    "date": "2026-12-18",
    "label": "DEC 18",
    "pulse": "今天的重点是正确性与采用边界：DSP映射必须保留RTL截断语义，工具更新开始同时处理安装回滚、缓存去重和锁文件兼容。另看本地生成工作流与大显存视觉模型；7条技术动态、3个趣味项目，研究窗口截至北京时间10:07。",
    "metrics": [
      {
        "value": "10",
        "label": "今日条目"
      },
      {
        "value": "9",
        "label": "本地可部署"
      },
      {
        "value": "1",
        "label": "具身进展"
      },
      {
        "value": "1",
        "label": "FPGA / EDA"
      }
    ],
    "items": [
      {
        "category": "3D 工作流 / 网格显存优化",
        "level": "DEC 17 · 非今日发布",
        "title": "ComfyUI｜solid重网格提前释放不用的BVH与定位平面",
        "summary": "昨天下午13:39合入#18506。solid remesh此前在_close_band阶段保留不再查询的GPU BVH与tet locator planes，现在每次扫描前释放、需要时重建。适合3D生成后处理；与12/16的HIP算子接入是不同改动。",
        "why": "作者RTX5090、comfy-kitchen0.2.44、resolution1024：200k面Kitchen路径峰值3171→1966MiB，3.8M面4832→3109MiB，称输出与速度不变。回退路径200k面2311→2010MiB，不能把两后端差值混算。GPL-3.0，需含提交的主分支与匹配依赖；数字是该重网格阶段，不是整条3D生成工作流或最低显存。本日报未复测，且无额外吞吐提升证据。",
        "source": "https://github.com/Comfy-Org/ComfyUI/pull/18506",
        "meta": [
          "昨日13:39合入",
          "显存生命周期 / 非生成提速",
          "作者5090测试 / 未复测"
        ]
      },
      {
        "category": "图像生成 / 模型下载管理",
        "level": "DEC 18 · 主分支合入",
        "title": "stable-diffusion.cpp｜DGL缺失模型可按需排队下载",
        "summary": "02:19合入#2632，sd-server可检查DGL声明的模型并手动下载缺失文件，无需全局开启--autodl。提供排队、取消、逐文件进度与速度，手动/自动任务协调避免重复传输和SHA256声明冲突。昨天已报的采样预览不再重复。",
        "why": "MIT，需新版sd-server、带model-source声明的脚本与足够磁盘；H3/H3 Image模板补了固定来源与hash，实际GPU/RAM仍取决于模型。下载请求需server API key，或带同源Origin的loopback请求；其他客户端只能查看缺失文件。支持重试/续传、刷新目录，不代表模型已授权或生成质量已验证。尚无端到端安装成熟度基准，本日报未启动下载或服务。",
        "source": "https://github.com/leejet/stable-diffusion.cpp/pull/2632",
        "meta": [
          "今日02:19合入",
          "排队 / 取消 / hash协调",
          "磁盘与权重许可另查"
        ]
      },
      {
        "category": "本地视觉语言模型 / MoE 推理",
        "level": "DEC 17首发 / DEC 18运行时接入",
        "title": "NemoChonk Nano Preview｜95B图文模型，按大显存观察项看",
        "summary": "官方HF模型卡称Mistral 5 Nano Preview：95.2B总参数、6.7B激活、图文输入/文字输出、1M标称上下文，12/17初始发布。llama.cpp今日06:02合入Nano/Flash支持，08:21另接内置MTP；适合关注自托管视觉模型的开发者。",
        "why": "官方参考部署使用专用vLLM fork，硬件表为单H100/H200，并列MXFP4精度与硬件FP8备注，服务精度路径需进一步核对；不列为消费端即装即用推荐。开权重采用自定义Mistral5 Ecosystem许可，非直接套MIT。llama.cpp作者Nano Metal检索验证到128K、MTP64K，不足以验证1M全程可靠；其表未列完整机器配置，本期不转述速度作购买依据。无本机下载/推理，Flash422B门槛更高。",
        "source": "https://huggingface.co/mistralai/NemoChonk-Nano-95B-A7B-Preview",
        "playUrl": "https://github.com/ggml-org/llama.cpp/pull/35028",
        "playLabel": "llama.cpp接入与测试边界",
        "meta": [
          "Preview / 图文输入",
          "官方H100/H200 / 自定义许可",
          "1M标称不等于本地验证长度"
        ]
      },
      {
        "category": "FPGA / Xilinx DSP 预加器",
        "level": "DEC 18 · 主分支合入",
        "title": "Yosys｜保留窄加法的回绕语义，修复错误DSP乘积",
        "summary": "#6683修正xilinx_dsp：窄$add/$sub的结果若会回绕，不能直接移进保留进位的DSP预加器。官方8位例x=192、y=234、z=253，RTL结果43010，旧网表却42242且无警告。与昨天SRL资源映射不同，本次是功能正确性。",
        "why": "ISC，需含提交的Yosys/synth_xilinx；覆盖DSP48E1与DSP48A1（xc6s）。只有结果按乘法器读取方式完整可表示时才打包，混合signedness跳过；不回绕的宽加法仍可映射。新增dsp_preadder_wrap等价测试，作者说大设计网表未变；流水形式只经组合用例间接覆盖，Microchip MACC_PA未能验证。没有Fmax/功耗结论，本日报未综合或板测。",
        "source": "https://github.com/YosysHQ/yosys/pull/6683",
        "meta": [
          "今日合入 / 等价性修复",
          "8位截断 / 符号扩展 / DSP打包",
          "流水与其他厂商覆盖有限"
        ]
      },
      {
        "category": "具身智能 / G1 仿真数据生成",
        "level": "DEC 18 · main合入",
        "title": "Isaac Lab｜G1方向盘生成与GR00T rollout移到无Kit链路",
        "summary": "09:41合入#9786，任务使用OVPhysX与OVRTX机器人相机，生成器/GR00T客户端改需CUDA；用既有occupancy grid做A*，不加载MobilityGen。重置时清步行动作、过期策略预测与接触历史，保存桌面位置以供回放。",
        "why": "这是G1仿真，不是实体机器人结果。代码BSD-3-Clause，SDK/模型另查许可；作者Linux+RTX PRO6000、92项focused测试，四段回放匹配4558状态。早期GR00T N1.5/step20000、固定一布局三次，Kit0/3、移植2/3，作者也说明样本太小；不能当可靠性提升统计。CPU/Kit viewport用户有兼容变化，需移除旧sensor_camera_view参数。未宣告新公开训练集/权重，消费GPU最低显存未给，未本机复跑。",
        "source": "https://github.com/isaac-sim/IsaacLab/pull/9786",
        "meta": [
          "今日09:41合入",
          "CUDA / OVRTX相机 / 仿真",
          "回放匹配与任务成功率分开"
        ]
      },
      {
        "category": "Python 工具链 / 缓存与锁文件",
        "level": "DEC 18 · 0.14.0正式发布",
        "title": "uv 0.14.0｜内容寻址缓存成为默认，升级影响比修复版更广",
        "summary": "06:59发布0.14.0。相同wheel内容跨index只存一份，支持hardlink时还能跨wheel共享相同文件；旧缓存复用，只有新缓存wheel去重。相较昨天0.13.17的原子写修复，这次改变默认缓存与兼容规则。",
        "why": "MIT或Apache-2.0，Windows/macOS/Linux现成发行包，无GPU需求。Windows/macOS默认改用系统证书，Linux仍用bundled；重复输出路径（含大小写冲突）的wheel会拒绝，下载size开始约束，旧uv降锁文件revision需显式refresh。内联脚本设置LOCKED/FROZEN却无锁文件会失败。采用前核对团队/CI版本及脚本锁；没给统一空间节省比例，旧缓存不会全量自动去重，本日报未升级环境。",
        "source": "https://github.com/astral-sh/uv/releases/tag/0.14.0",
        "meta": [
          "今日06:59正式版",
          "内容寻址 / 系统CA / 锁文件",
          "明确升级兼容变化"
        ]
      },
      {
        "category": "编码 Agent / 插件安装回滚",
        "level": "DEC 18 · main合入",
        "title": "Codex｜插件包与安装收据一起就绪，再切换生效",
        "summary": "09:47合入#69008，远程插件先在缓存外准备bundle和receipt，再整体替换目录。此前先启用bundle后写收据，失败时可能留下缺remote ID、无法确认归属的新安装；现在发布失败会尝试恢复旧目录。",
        "why": "Apache-2.0，面向插件用户/维护者，需包含提交的后续构建，不能假设已进入你的桌面发行版。并发安装挡住回滚时保留新安装与备份；补旧收据前检查manifest名，同一远程版本并发安装视为成功。加了收据写失败、并发、回滚失败及symlink缓存清理回归，但无用户级成功率或跨平台性能表。它不新增插件权限隔离，未本机安装插件验证。",
        "source": "https://github.com/openai/codex/pull/69008",
        "meta": [
          "今日09:47合入",
          "bundle + receipt / 整目录替换",
          "并发与失败恢复 / 非权限沙箱"
        ]
      },
      {
        "category": "本地游戏 / 猫咪回合冒险",
        "level": "趣味发现 / 非今日首发",
        "title": "Claw & Order｜带猫咪公会抢回被大鹅偷走的面粉",
        "summary": "面包师Baguette拿旧法棍踏上冒险：招不同职业的猫，掷骰回合战斗，回来钓鱼、烘焙和装修公会。12/17晚首发，今日有作者介绍；建议先20–30分钟，当前游戏页标Demo约1–2小时，公告说2–3小时，时长尚不一致。",
        "why": "免费/自定价Demo：Windows459MB、Linux451MB，键鼠或手柄；开头第一章、猫最高3级、四处地图。作者称同电脑存档可继承完整版，Steam抢先体验页仍待上线；不当现成完整版推荐。完整离线、账号、最低配置及源码/许可证未确认，源码未核验开放；作者标无生成式AI。未下载安装或试玩，保留Demo存档再换版本。",
        "source": "https://bripaisleyhome.itch.io/claw-order-adventurers-guild",
        "sourceLabel": "官方Demo页面",
        "playUrl": "https://bripaisleyhome.itch.io/claw-order-adventurers-guild",
        "playLabel": "Windows / Linux Demo下载",
        "meta": [
          "20–30分钟起",
          "本地键鼠或手柄 / 自定价Demo",
          "未试玩 / 时长以当前页面为准"
        ]
      },
      {
        "category": "本地游戏 / 地形与多路塔防",
        "level": "趣味发现 / 今日发布",
        "title": "Orcbreak Ridge｜炮台放在好弯道，却漏了另一条路",
        "summary": "山脊挡射线，三路敌人拆向两扇门；边战斗边赚废料，买塔、升级或卖掉错误布局。九塔、八战场、24个战役行动。今日首发，建议15–25分钟；红色工兵漏过会造成三倍损失。",
        "why": "Windows x64、134MB ZIP v0.8.1，鼠标放塔/查看，B建造、F火力支援、空格暂停；手机未列支持。核对时官网$0（原$1），官方优惠止2026-12-18 18:30UTC，即北京时间12/19 02:30，之后按官网现价。领取账号/离线、存档与源码/许可证未确认；作者标无生成式AI。只提供官方页，未领取、下载安装或试玩。",
        "source": "https://rexvaga.itch.io/orcbreak-ridge",
        "sourceLabel": "官方页面与当前价格",
        "playUrl": "https://itch.io/s/240890/orcbreak-ridge-free-launch-day",
        "playLabel": "官方限免详情 / 下载入口",
        "meta": [
          "15–25分钟体验预算",
          "Windows / 鼠标键盘",
          "限免止12/19 02:30北京 / 未试玩"
        ]
      },
      {
        "category": "本地游戏 / 冰淇淋波次射击",
        "level": "趣味发现 / 今日更新",
        "title": "Sprinkle Shop｜拿软冰淇淋枪，把排队潮打成糖针",
        "summary": "读顾客口味，去对应桶装填，对着人群持续喷射；填满后卡通脑袋膨胀爆成糖针，错口味只添乱。四个campaign班次加无尽波次。今日0.4.6的扇形喷嘴可一枪覆盖近处同口味顾客，远处用细喷嘴，旧存档作者称兼容。",
        "why": "Windows134MB ZIP，WASD走、鼠标瞄准/左键喷、E装填、B换颜色、Esc暂停、F11全屏。建议10–15分钟；属于怪诞射击，不是纯悠闲经营。核对时$0（原$2.99），官方限免止12/18 20:42UTC＝北京12/19 04:42；过期看官网。手机、完整离线、领取账号和源码/许可证未确认；作者标无生成式AI。未下载或试玩。",
        "source": "https://rexvaga.itch.io/sprinkle-shop",
        "sourceLabel": "作者游戏页与版本",
        "playUrl": "https://itch.io/s/241358/sprinkle-shop-free-launch-day",
        "playLabel": "官方限免详情 / 下载入口",
        "meta": [
          "10–15分钟体验预算",
          "Windows / 键鼠 / v0.4.6",
          "限免止12/19 04:42北京 / 未试玩"
        ]
      }
    ],
    "deepDive": {
      "title": "DSP能装得下，不代表可以吞掉RTL里的截断",
      "text": "Yosys #6683的八位例子说明了综合优化最容易漏的边界。x=192、y=234时，wire[7:0] s=x+y先把426截成170，再乘253，16位结果43010。若把加法直接放进更宽DSP预加器，它保留进位，426×253再截16位得到42242；看似少一个外部加法，功能却变了。修复检查加/减单元自己的输出是否容得下所有结果，以及乘法端的符号/零扩展方式，不能只看DSP端口上限。长期值得养成的习惯是把每个中间值的位宽、signedness与截断点写清，并对溢出边界做RTL—网表等价检查。下一步可复用官方dsp_preadder_wrap测试，另补自己的流水和混合符号用例；本日报只核验补丁与算式，未运行综合，不能据此报告资源或Fmax收益。",
      "source": "https://github.com/YosysHQ/yosys/pull/6683"
    },
    "noise": "判断：今天应防两种过度简化：把“Nano、6.7B激活”当成手机内存需求，把内容寻址缓存当成升级后磁盘立刻全量变小。总权重、KV、服务后端、缓存新旧版本各有成本；同样，目录回滚与仿真回放成功也不能自动推出插件隔离或实体机器人可靠性。"
  },
  {
    "date": "2026-12-17",
    "label": "DEC 17",
    "pulse": "今天更有价值的是采用路径变清楚：单步超分进入ComfyUI核心，Xilinx移位寄存器映射补齐，机器人运动策略同时给出训练、跨引擎验证和实体部署入口。7条技术动态，另附3个趣味项目；研究窗口截至北京时间10:13。",
    "metrics": [
      {
        "value": "10",
        "label": "今日条目"
      },
      {
        "value": "9",
        "label": "本地可部署"
      },
      {
        "value": "2",
        "label": "具身进展"
      },
      {
        "value": "1",
        "label": "FPGA / EDA"
      }
    ],
    "items": [
      {
        "category": "超分辨率 / 单步图像增强",
        "level": "DEC 17 · 主分支合入",
        "title": "ComfyUI｜核心接入Kandinsky ImageSR 2.0，无需文本编码器",
        "summary": "02:19合入#18511：BF16与官方INT8 ConvRot文件可直接放models/diffusion_models，使用FLUX.1 VAE、切片编码、一次Euler采样与拼接。新增ImageSR Scheduler和通用Empty Conditioning，scale1–4、creativity0–8。是新的核心接入，不是模型今天首发。",
        "why": "适合已有ComfyUI的照片增强用户。ComfyUI GPL-3.0，模型/管线MIT、官方bundle的FLUX VAE Apache-2.0；需匹配PyTorch/后端与主分支构建。模型卡BF16 transformer磁盘7.39GiB，不等于最低显存。作者独立运行时H10080GB、1024输入×4、预热三次中位、编译DiT/VAE+FA3为4.04秒、峰值9.35GiB；不能当消费卡或本次ComfyUI基准。分块/VAE仍有开销，未本机生成。",
        "source": "https://github.com/Comfy-Org/ComfyUI/pull/18511",
        "playUrl": "https://huggingface.co/kandinskylab/Kandinsky-ImageSR-2.0",
        "playLabel": "官方权重、许可与独立运行时基准",
        "meta": [
          "今日02:19核心接入",
          "BF16 / INT8 ConvRot / 单步",
          "无文本编码器 / 未复测"
        ]
      },
      {
        "category": "图像生成 / DGL 采样预览",
        "level": "DEC 16 · 非今日发布",
        "title": "stable-diffusion.cpp｜服务器DGL任务终于能返回中间预览",
        "summary": "昨晚23:26合入#2624，DGL jobs接受preview与preview_interval，通过现有GET job接口返回preview。默认仍为none；未知模式或非法值返回HTTP400。适合自建界面、长工作流中检查生成是否跑偏的人。",
        "why": "MIT，需包含提交的sd-server及相应DGL observer/decoder；CPU/GPU与显存要求随模型，预览解码另有开销，无新增最低值。作者Linux+AMD集显Vulkan，SD1.5双ControlNet512×512/12步及SDXL768×768/30步，proj/vae预览与无预览最终像素一致；tae未测。不是推理提速，也不代表所有后端像素一致，本日报未启动服务。",
        "source": "https://github.com/leejet/stable-diffusion.cpp/pull/2624",
        "meta": [
          "昨晚23:26合入",
          "HTTP任务API / 默认关闭",
          "proj与vae验证 / tae未测"
        ]
      },
      {
        "category": "本地 LLM 推理 / Adreno OpenCL",
        "level": "DEC 17 · 主分支合入",
        "title": "llama.cpp｜A8X启用更多dp4a与注意力路径，840和850收益不同",
        "summary": "08:50合入#34528，把部分X2E专用默认值推广到Adreno840/850，并移除旧850驱动例外；GQA2/16、head256/512的decode注意力路径也接受A8X。与12/14闲置缓冲清理不同，这次主要改算子选择。",
        "why": "MIT，Android ARM64/OpenCL构建与当前驱动，不是一键手机App。作者840、Qwen3-4B Q4_K_M、pp512三轮轮换：同构建dp4a关148.6→开176.1tok/s，tg128中位比1.001；850因coopmat优先而大致持平，部分pp约-1.4%。Gemma4 MTP示例修掉FA开时落CPU的回退，但不能推广成所有decode更快。开关可手动关闭，主分支仍有既有容差失败，未给统一RAM/显存门槛，未本机复测。",
        "source": "https://github.com/ggml-org/llama.cpp/pull/34528",
        "meta": [
          "今日08:50合入",
          "840 / 850与驱动条件分开",
          "prefill收益不等于decode收益"
        ]
      },
      {
        "category": "FPGA / Xilinx SRL 综合映射",
        "level": "DEC 16 · 非今日发布",
        "title": "Yosys｜$bmux读取的移位寄存器也能映射SRL",
        "summary": "12/16合入#6674，xilinx_srl识别peepopt/read_slang产生的$bmux读口，每个输出bit使用一条链。官方问题示例由256个FDRE变为8个SRLC32E；仍被其他逻辑读取的链上触发器也保留init，避免错误变x。",
        "why": "ISC代码，需带提交的Yosys及对应Xilinx综合流程。适合多位可变抽头移位寄存器，附xilinx_srl_bmux回归；这是特定网表与Xilinx原语的映射结果，不能推广到任意FPGA或任意256个寄存器。没有布局布线、Fmax、功耗或实际板测数据，采用时要核对初始化、扇出和最终器件报告；本日报未运行综合。",
        "source": "https://github.com/YosysHQ/yosys/pull/6674",
        "meta": [
          "昨日合入",
          "256 FDRE → 8 SRLC32E为特例",
          "综合映射 / 未布局布线"
        ]
      },
      {
        "category": "具身智能 / 人形运动策略部署",
        "level": "DEC 16 · 非今日发布",
        "title": "Agibot mc-rl｜灵犀X2的PPO、MuJoCo与ROS2链路公开",
        "summary": "仓库元数据为昨晚20:19创建，面向lx2501/T2.5、29自由度X2。代码、URDF、约1.7MB policy.onnx与说明可读；用Isaac Lab训练导出ONNX，MuJoCo做Sim2Sim，ROS2加载同一策略上机。公司称已通过实体速度范围验证，非独立复现。",
        "why": "原始代码/文档Apache-2.0，依赖各自授权；权重条款未单列。训练参考RTX5090、驱动≥580.65、IsaacSim5.1/Lab2.3.2、Python3.11；部署为ROS2 Humble/Python3.10，不能混同一个环境。仅MuJoCo验证可不装Isaac/ROS，也不需机器人。实体需要X2、AimDK、关节状态与IMU，硬件成本未给；未核验训练数据集开放。rl_gains未硬件辨识，倾倒阈值近90°，文档要求吊装与硬件急停；无失败率/长测时长统计，未本机训练或上机。",
        "source": "https://github.com/AgibotTech/mc-rl",
        "playUrl": "https://github.com/AgibotTech/mc-rl/blob/main/docs/en/getting-started.md",
        "playLabel": "环境、仿真与实体测试边界",
        "meta": [
          "昨日20:19新仓库",
          "代码 + ONNX / 数据集未核验",
          "公司实体自述 / 非新VLA"
        ]
      },
      {
        "category": "具身智能 / 仿真触觉传感器",
        "level": "DEC 17 · main合入",
        "title": "Isaac Lab｜Newton hydroelastic触觉暴露taxel变形与有效性",
        "summary": "06:53合入#9502，新增TactileSensor包装Newton hydroelastic SDF传感器，输出每taxel法向变形、状态bitflags、有效mask，以及可选二维max-pool图。是四份改动中的基础传感器部分，演示、RL任务和文档另列后续PR。",
        "why": "项目代码BSD-3-Clause，Newton/Warp与其他组件另查许可；需匹配Newton碰撞API、hydroelastic SDF配置及仿真环境，最低GPU/显存未说明。作者对应传感器测试8通过，并补配置一致性检查。本次是仿真接口，不是实体触觉硬件标定或触觉策略成功率；无新模型权重/数据集与真实机器人结果。不要把后续螺母拧紧任务当本PR已经交付，未本机运行。",
        "source": "https://github.com/isaac-sim/IsaacLab/pull/9502",
        "meta": [
          "今日06:53合入",
          "SDF / taxel / 仅仿真",
          "四份改动的基础部分"
        ]
      },
      {
        "category": "Python 工具链 / 安装缓存完整性",
        "level": "DEC 17 · 0.13.17发布",
        "title": "uv｜原子替换安装文件，避免经链接改坏缓存",
        "summary": "05:39发布0.13.17，包含#23947等安装修复。大小写不敏感文件系统上，wheel的.data/purelib/record可能与RECORD同路径且硬链接回缓存；直接重写会截断缓存文件。新路径先在同目录写临时文件并flush，再原子替换。",
        "why": "适合Windows/共享wheel缓存、反复创建Python环境的人。MIT或Apache-2.0，现成跨平台工具，通常不需GPU。跨文件系统rename失败后的copy回退也改用原子替换，测试覆盖hardlink RECORD与relocation覆盖symlink。不是所有安装错误的通用修复，也无安装加速基准；升级后仍需检查已被改坏的缓存，不能假设旧缓存自动修复。本日报未安装或重跑上游测试。",
        "source": "https://github.com/astral-sh/uv/releases/tag/0.13.17",
        "playUrl": "https://github.com/astral-sh/uv/pull/23947",
        "playLabel": "触发条件与原子替换实现",
        "meta": [
          "今日05:39正式版本",
          "Windows大小写 / hardlink / symlink",
          "完整性修复 / 非速度宣传"
        ]
      },
      {
        "category": "浏览器游戏 / 移动炮塔合作",
        "level": "趣味发现 / 今日公告",
        "title": "Moving Towers｜塔不用造，开着它冲进怪群",
        "summary": "驾驶小弓箭车守道路，边瞄准射击边冲刺把哥布林和兽人撞开；波间选祝福和陷阱，PC Demo还有营地成长、最多4人同屏及机械恐龙RED REX。今日公告，建议先10–20分钟；网页只提供核心机制简版。",
        "why": "HTML5在线入口与238MB Windows10/11 64位build33原型，自定价。手柄推荐；键鼠WASD移动、鼠标瞄准、左键射击、空格冲刺/按住奔跑。PC版明确需联网激活tester code，取得测试码方式未确认，不承诺可直接畅玩完整Demo或全离线。手机、账号、存档及源码/许可证未确认；AI辅助声音，未下载/启动/试玩。",
        "source": "https://funnypotatogames.itch.io/movingtowers",
        "sourceLabel": "官方页面与测试版条件",
        "playUrl": "https://funnypotatogames.itch.io/movingtowers",
        "playLabel": "网页试玩 / PC测试版",
        "meta": [
          "10–20分钟体验预算",
          "键鼠或手柄 / 原型",
          "PC需测试码 / 未试玩"
        ]
      },
      {
        "category": "浏览器游戏 / 飞盘物理运动",
        "level": "趣味发现 / 非今日发布",
        "title": "Layout: Ultimate Disc｜抛一条弧线，让队友在空中接住",
        "summary": "7对7飞盘比赛，挑抛线、力度和出手时机，利用升力、阻力、自旋与风制造弧线；还有跑位、换人和阵型。12/16公告的免费beta，建议约30分钟；网页画面简化，Windows版作者称更流畅，未实测对比。",
        "why": "HTML5与83MB Windows ZIP v0.1.3，电脑键鼠，H查看按键；作者明确不支持手机。英/葡语，无中文列项。锦标赛有存档，但网页初始联网、完整离线和账号要求未确认；清理浏览器数据可能丢进度。源码/许可证未确认，AI辅助代码/图像/文本；只给官方入口，未下载或试玩，物理表现不是本日报验证结果。",
        "source": "https://wagtfaim.itch.io/layout-ultimate-disc",
        "sourceLabel": "作者游戏页",
        "playUrl": "https://wagtfaim.itch.io/layout-ultimate-disc",
        "playLabel": "在线玩 / Windows下载",
        "meta": [
          "约30分钟",
          "桌面键鼠 / 不支持手机",
          "免费beta / 未试玩"
        ]
      },
      {
        "category": "浏览器游戏 / 布阵自动战斗",
        "level": "趣味发现 / 今日公告",
        "title": "Hunters Tactics｜后排总倒？先只挪一个猎人试试",
        "summary": "首尔圣水站地下的Gate重开，挑猎人、排阵型，战斗自动进行。好玩点在于只挪一格就可能改变敌人冲向谁。今日公告，免费网页Demo含四幕；建议先10–15分钟试几场，这是体验预算而非通关时长。",
        "why": "桌面HTML5页面可读，英/韩语，推荐全屏；具体点击/拖放键位、手机触屏未说明，以进入后的提示为准。2027年2月beta是计划，不当现成完整版。需联网加载，离线、账号、存档与源码/许可证未确认；公开入口未列强制购买，AI辅助插画/声音/代码。未实际试玩或验证四幕能通关。",
        "source": "https://studioah.itch.io/hunters-tactics",
        "sourceLabel": "作者Demo页面",
        "playUrl": "https://studioah.itch.io/hunters-tactics",
        "playLabel": "在线Demo",
        "meta": [
          "10–15分钟体验预算",
          "桌面 / 英韩 / 四幕Demo",
          "未试玩 / 保存方式未确认"
        ]
      }
    ],
    "deepDive": {
      "title": "单步超分的采用门槛：采样只有一步，整条流程仍要算清",
      "text": "Kandinsky ImageSR 2.0进入ComfyUI核心，长期价值在于少了文本编码器和定制加载链路，但“一步”只指去噪步数。先插值、分tile、VAE编码、Euler一步、解码和重叠拼接仍耗时，creativity调高也不能替代内容保真评估。官方独立运行时H100基准包含25% overlap、预热三次中位及编译DiT/VAE+FlashAttention3，1024输入×4为4.04秒、9.35GiB峰值；它不能直接证明ComfyUI在某张12GB消费卡上同速或必定装得下。建议固定输入/尺寸/tile/overlap，以bicubic作基线，分别记录加载、VAE、采样和总耗时，重点看文字、小纹理与tile边界。单图增强也不等于视频跨帧一致；本日报未运行模型，所有性能数值均为来源报告。",
      "source": "https://huggingface.co/kandinskylab/Kandinsky-ImageSR-2.0"
    },
    "noise": "判断：最该滤掉的是把“刚被转发”“新增工作流接入”和“模型今天首发”混为一谈，以及把单步当成零成本超分。另一个边界是仿真触觉、厂商吊装保护下的实体自述和独立实机长测三者不同；看到代码与短演示，还不足以推出低成本、可直接安全复现。"
  },
  {
    "date": "2026-12-16",
    "label": "DEC 16",
    "pulse": "今天值得看的是把闲置资源和缺失数据补回来：AMD网格节点终于用上HIP，量化KV能走CPU分块预填充，MoE借用空闲显存；VR遥操作则开始真正保存任务相机观测。7条技术动态，另附3个近期小游戏；研究截至北京时间10:13。",
    "metrics": [
      {
        "value": "10",
        "label": "今日条目"
      },
      {
        "value": "10",
        "label": "本地可部署"
      },
      {
        "value": "1",
        "label": "具身进展"
      },
      {
        "value": "1",
        "label": "FPGA / EDA"
      }
    ],
    "items": [
      {
        "category": "图像生成 / 参考图编辑",
        "level": "DEC 16 · 主分支合入",
        "title": "stable-diffusion.cpp｜Krea2参考图改走正确Qwen3-VL编码路径",
        "summary": "北京时间02:20合入#2621，修正参考图归一化、DeepStack特征与M-RoPE位置ID，并加入Turbo Style Reference、Identity Edit v1.1两份DGL模板。适合本地风格参考和人物身份编辑，区别于昨天的内存与Metal映射修复。",
        "why": "MIT代码，需匹配Krea2、Wan2.1 VAE、Qwen3-VL 4B、视觉projector及对应社区LoRA，模板不会自动替你取得全部权重。风格模板视觉预算384×384、VAE预算1024×1024、参考token timestep为0；身份模板用当前去噪timestep，不能混用配置。Windows/Linux/macOS的可用后端及RAM/显存取决于整套模型；没有新硬件门槛或画质基准，模型与LoRA许可另查，未本机生成。",
        "source": "https://github.com/leejet/stable-diffusion.cpp/pull/2621",
        "playUrl": "https://github.com/leejet/stable-diffusion.cpp/blob/master/docs/models/krea2.md",
        "playLabel": "模型文件、模板和参考配置",
        "meta": [
          "今日02:20合入",
          "两种参考预处理 / timestep",
          "主分支构建 / 未本机运行"
        ]
      },
      {
        "category": "3D 工作流 / ROCm 网格处理",
        "level": "DEC 16 · 主分支合入",
        "title": "ComfyUI｜AMD重网格与减面不再总走torch/scipy回退",
        "summary": "05:08合入#17581：RemeshMesh和DecimateMesh按PyTorch构建选择comfy-kitchen的HIP或CUDA后端，保留可用性与能力检查。之前只接受CUDA，ROCm构建一直回退。适合本地3D生成后的网格整理。",
        "why": "作者gfx1200、229k面网格、solid重网格resolution1024：63.6→8.6秒；将所得10.4M面减至200k面：9.8→5.5秒。两阶段不能合算成模型生成提速。GPL-3.0代码，需ROCm/PyTorch和可用HIP算子，comfy-kitchen≥0.2.42，主分支当时固定0.2.44；CUDA行为不变。此提交晚于昨天v0.49.0标签，别假设旧整合包已包含。未给统一显存门槛或全AMD卡测试，未本机复测。",
        "source": "https://github.com/Comfy-Org/ComfyUI/pull/17581",
        "meta": [
          "今日05:08合入",
          "gfx1200作者测试 / 分阶段计时",
          "v0.49.0之后的提交"
        ]
      },
      {
        "category": "本地 LLM 推理 / CPU 量化 KV",
        "level": "DEC 16 · 主分支合入",
        "title": "llama.cpp｜CPU量化与不同类型K/V也能走分块预填充",
        "summary": "00:33合入#33664，CPU tiled flash attention不再只接受相同F16/F32 K/V；支持可转float的量化和非对称K/V。适合CPU本地推理、希望压缩长上下文KV但又不想让prefill退回标量路径的人。",
        "why": "作者Xeon Silver4210R、10线程、Qwen3-8B Q4_K_M、pp512@d4096、-fa1/-ub512/-r2：q8_0/q8_0由10.33→30.76 tok/s，F16/F16约29.7→29.8；Xiaomi15/Snapdragon8 Elite六线程、纯CPU对应5.19→11.55。MIT，x86/Android ARM64源码构建；RAM依模型/上下文，额外每线程DK float暂存。decode分流代码保持不变，不能写成生成三倍快；RISC-V相关代码更新但未实机编译，量化质量仍需自测。作者算子回归非本机验证。",
        "source": "https://github.com/ggml-org/llama.cpp/pull/33664",
        "meta": [
          "今日00:33合入",
          "CPU prefill / 量化与非对称KV",
          "模型量化和KV量化分开看"
        ]
      },
      {
        "category": "本地 LLM 推理 / MoE 缓存复用",
        "level": "DEC 15 · 非今日发布",
        "title": "llama.cpp｜把prefill空下来的计算缓冲借给MoE专家缓存",
        "summary": "昨晚23:34合入#33473，晚于上一期研究截止时间。CPU保留MoE专家时，较大的-ub会留一块decode几乎不用的GPU计算区；新实现让小ubatch图把这块区域当额外专家cache，遇到大prompt再覆盖并重新填充。",
        "why": "MIT，需-cmoe/-ncmoe及CUDA/HIP类无buffer大小限制的GPU；Metal/Vulkan/SYCL不适用。作者RTX5090、Qwen3.8-Flash-Next+MTP、-ub8192、18.5GB cache报告decode+12%，prefill无差异；仅生成64token反而-2.9%，约80–100token才回收冷缓存成本。18.5GB是该测试cache，非通用最低显存。自动 sizing扣小图需求再留25%余量；不是权重文件变小，也不是昨天Vulkan FP8。未本机复测。",
        "source": "https://github.com/ggml-org/llama.cpp/pull/33473",
        "meta": [
          "昨晚23:34 / 上期截止后",
          "CUDA / HIP / CPU专家卸载",
          "短输出可回退 / 不支持Metal"
        ]
      },
      {
        "category": "FPGA / SVA 采样值函数",
        "level": "DEC 16 · 主分支提交",
        "title": "Verilator｜采样值函数支持unpacked array，另修首拍$past随机值",
        "summary": "10:08提交422a267，补充unpacked array采样值函数支持，回归包含$past的多拍、升降序数组、矩阵与切片。00:07另一提交b692d26修正--x-assign unique下首拍$past默认X被随机化的问题。",
        "why": "适合给RTL写数组断言、检查初始化边界的SystemVerilog验证项目。源码构建+C++工具链；文件依LGPL-3.0/Artistic-2.0等声明。首拍修复针对二态转换默认采样值，JSON/四态路径保留相应语义，不能推成把所有X都清零。可先跑t_past和t_past_x_assign_unique回归；本次未编译仿真。没有新器件支持、资源、时序或吞吐数据，本项属于验证语义完善。",
        "source": "https://github.com/verilator/verilator/commit/422a267b2098a7619afb95beb5deae102b7b7f12",
        "playUrl": "https://github.com/verilator/verilator/commit/b692d26cf12c01160a279c71c4d38ff9ad456279",
        "playLabel": "首拍$past修复与回归",
        "meta": [
          "今日10:08 + 00:07",
          "unpacked数组 / 首拍边界",
          "未本机仿真 / 非综合改善"
        ]
      },
      {
        "category": "具身智能 / VR 示教相机采集",
        "level": "DEC 16 · main合入",
        "title": "Isaac Lab｜OVXR示教保留任务相机，面板画面与训练观测分开",
        "summary": "09:43合入#9751。之前record --ovxr移除全部任务相机，示教只有状态；现在保留相机观测。OVRTX相机要求CUDA模拟设备且会话渲染位于模拟GPU；CPU或分离GPU路径移除不兼容相机并报警，Newton Warp相机另行处理。",
        "why": "这是VR操控仿真与数据记录，不是实体机器人验证，也无新VLA权重/训练集发布。BSD-3-Clause项目代码，Isaac/OVXR等组件另有许可；需匹配GPU/SDK与头显。作者Meta Quest+RTX PRO6000 Blackwell、单环境GR1T2约8step/s，目标20Hz，无同场state-only基线；G1的420步含左右腕相机，但头显panel相机不进观测。单元138通过，split-GPU仅单测，G1有CUDA graph捕获报错后回退继续的已知问题。消费卡最低显存、整套成本未给，未本机运行。",
        "source": "https://github.com/isaac-sim/IsaacLab/pull/9751",
        "meta": [
          "今日09:43合入",
          "仿真 + 真实头显 / 非实体机器人",
          "图像观测与VR面板分开"
        ]
      },
      {
        "category": "编码 Agent / 后台任务生命周期",
        "level": "DEC 16 · dev分支合入",
        "title": "OpenCode｜子任务汇报前等所属工作结束，发行版默认仍关闭",
        "summary": "08:02合入#71470，把subagent_join的任务树等待和多轮最终消息拼接扩展到Code Mode agent()/worker.ask()。所属非持久后台工作要收敛后再返回；persistent shell不阻塞，stop会清理对应任务树，减少残留任务串入下一轮。",
        "why": "MIT，本地CLI/桌面开发构建可采用，但不是新的权限沙箱。08:05的#71501说明local/dev默认开启、发行版默认关闭，可用flag覆盖；别把主分支接入写成所有用户已启用。作者Code Mode相关163测试通过，flag默认变更另报230通过/12跳过，均未由本日报复跑。模型调用仍需配置供应商/本地服务，可能计费；该改动没有跨平台生产可靠性、成本或失败恢复成功率基准。本日报未运行该功能。",
        "source": "https://github.com/anomalyco/opencode/pull/71470",
        "playUrl": "https://github.com/anomalyco/opencode/pull/71501",
        "playLabel": "渠道默认值与开关说明",
        "meta": [
          "今日08:02 / 08:05",
          "dev/local开 / release关",
          "生命周期管理 / 非权限隔离"
        ]
      },
      {
        "category": "本地游戏 / 水果凑十构筑",
        "level": "趣味发现 / 非今日发布",
        "title": "Fruiten｜框出和为10的水果，赚来的钱买海报改玩法",
        "summary": "鼠标拉框把水果数值凑成10，松手出售；回合之间逛晨间市场，选海报和升级，让原本不想碰的水果也值得留意。12/15公告；免费Windows Demo可玩Fuji苹果七天共21轮，最多48海报、12道具、10商店升级，建议15–25分钟先跑一局。",
        "why": "官方57MB Windows64位ZIP，解压后本地运行，鼠标输入，含简繁中文；Demo声明无广告/每日次数限制。Android/iOS完整版是后续计划，别当现成手机版，未来价格未定。源码/许可证、完整离线与账号要求未确认，存档机制未确认，更新前备份。作者披露AI辅助代码/英文文案；页面能读取，未下载、启动或试玩。",
        "source": "https://orakgarakgames.itch.io/fruiten",
        "sourceLabel": "官方Demo页面",
        "playUrl": "https://orakgarakgames.itch.io/fruiten",
        "playLabel": "官方Windows下载",
        "meta": [
          "15–25分钟体验预算",
          "Windows64位 / 鼠标 / 中文",
          "免费Demo / 未下载未试玩"
        ]
      },
      {
        "category": "浏览器游戏 / 整理与自动化",
        "level": "趣味发现 / 非今日首发",
        "title": "Sort the Mountain｜两百多万件垃圾，从夹子整理到传送机",
        "summary": "给垃圾分类赚材料，买工具、雇海鸥与村民，再搭传送带、无人机和传送机。山里还埋着村庄旧物和故事。12/15有浏览器版公告；这是近期beta0.7.6发现，不把更早开发内容当今日首发。建议先15–20分钟，作者称完整约3小时。",
        "why": "免费HTML5，另有Windows152MB/macOS165MB官方包；键鼠/手柄、按键可改，英法荷语，无中文列项。作者说明自动保存与3个槽；网页存储仍可能因清理浏览器丢失。初始加载联网，下载版完整离线和账号要求未确认；源码/许可证未确认。仍在调平衡/美术/翻译，AI辅助代码/图像/文本；未下载安装或试玩，不保证beta没有阻塞。",
        "source": "https://taram-the-lost.itch.io/sort-the-mountain",
        "sourceLabel": "官方游戏与下载页",
        "playUrl": "https://taram-the-lost.itch.io/sort-the-mountain",
        "playLabel": "在线玩 / Win与Mac下载",
        "meta": [
          "15–20分钟起 / 完整约3小时为作者说法",
          "键鼠或手柄 / beta0.7.6",
          "未试玩 / 留意浏览器存档"
        ]
      },
      {
        "category": "手机游戏 / 赛车车队经营",
        "level": "趣味发现 / 非今日发布",
        "title": "Scuderia｜在手机上当车队经理，进站还是再撑一圈？",
        "summary": "招聘车手工程师、谈合同和赞助、研发赛车，再看2D赛道上的比赛，决定轮胎、油量、驾驶模式与进站。三个锦标赛由8/10/12站逐级晋升，可10倍速或跳结果。12/15晚公告，建议先15–30分钟体验一个周末。",
        "why": "Android手机/平板横屏触屏，官方47MB APK v0.12.1，免费/自定价；作者声明全离线、无广告/内购，每次决策自动存档+3槽。英意西葡德语，无中文列项。源码/许可证和最低Android版本未确认；账号未说明，离线声明未实测。首个公开版可能有平衡/界面问题，作者披露AI辅助代码/图像/文本；只给官方入口，未为试玩安装软件。",
        "source": "https://luxmea.itch.io/scuderia-racing-team-manager",
        "sourceLabel": "作者游戏页",
        "playUrl": "https://luxmea.itch.io/scuderia-racing-team-manager",
        "playLabel": "官方Android下载",
        "meta": [
          "15–30分钟体验预算",
          "Android横屏 / 触屏 / 作者称离线",
          "自定价 / 未安装未试玩"
        ]
      }
    ],
    "deepDive": {
      "title": "MoE借用显存：平均吞吐变好，短请求却可能更慢",
      "text": "llama.cpp #33473没有压缩专家权重，而是利用prefill与decode的不同生命周期：大ubatch预填充占用的计算buffer在小步生成时闲置，于是把专家cache银行放进该区域；下一次大prompt会覆盖它，后续decode再从冷cache填起。作者同一RTX5090配置下长decode约+12%，64token短输出却-2.9%，说明收益取决于复用次数而非只看空闲显存量；四并发报告5–25%也依输出长度和请求更替。相比一直常驻的cache，这种借用降低资源浪费，却引入失效/重填边界，且目前不支持Metal/Vulkan/SYCL。下一步应在同模型、量化、-ub、cache配置下分别测短/长输出和连续请求，记录TTFT、decode与总完成时间，并检查峰值显存；本日报只核验作者PR，没有跑模型或用单项吞吐代替用户等待时间。",
      "source": "https://github.com/ggml-org/llama.cpp/pull/33473"
    },
    "noise": "判断：本日最容易过度解读的是把CPU预填充的约3倍、AMD重网格的约7倍、MoE长输出的12%拼成“端侧全面加速”。它们的硬件、阶段与数据都不同，短MoE请求还可能回退。VR头显里能看到图像，也不代表相机观测已写进数据集，更不能当实体机器人结果。"
  },
  {
    "date": "2026-12-15",
    "label": "DEC 15",
    "pulse": "今天的信号是“可部署”越来越取决于边界条件：无缝纹理需要模型与VAE一起处理，FP8加速要匹配显卡与工作负载，机器人接入还必须交代断链和故障行为。本期6条技术动态，另附4个近期小游戏；研究截至北京时间22:19。",
    "metrics": [
      {
        "value": "10",
        "label": "今日条目"
      },
      {
        "value": "6",
        "label": "本地可部署"
      },
      {
        "value": "1",
        "label": "具身进展"
      },
      {
        "value": "1",
        "label": "FPGA / EDA"
      }
    ],
    "items": [
      {
        "category": "图像生成 / 无缝纹理",
        "level": "DEC 15 · v0.49.0发布",
        "title": "ComfyUI｜模型和VAE一起环绕，生成可平铺纹理",
        "summary": "北京时间09:20发布v0.49.0，新增Seamless Tiling、Seamless Tiling (VAE)及Offset Image。模型把左右/上下边缘当作邻居，VAE也处理边界；可沿X、Y或双轴平铺。适合游戏材质、壁纸与程序美术。",
        "why": "支持Flux、Krea2、Qwen Image、Z-Image、Ideogram、MOSS、MiniMax H3 Image等具体家族；未支持模型会忽略补丁，Flux丢弃背景token时也跳过环绕。Windows/Linux/macOS，代码GPL-3.0；仍需对应模型、PyTorch和匹配后端，显存取决于模型/尺寸，未提供统一最低值。先用Offset Image重复成网格查接缝，不能把一个模型成功推广到全部模型；未本机运行。12/11已报的CUDA Graphs和张量释放本次不再当新突破。",
        "source": "https://github.com/Comfy-Org/ComfyUI/releases/tag/v0.49.0",
        "playUrl": "https://github.com/Comfy-Org/ComfyUI/pull/18431",
        "playLabel": "方法、支持列表与示例工作流",
        "meta": [
          "今日09:20正式版本",
          "模型补丁 + VAE补丁",
          "未本机生成 / 权重许可另查"
        ]
      },
      {
        "category": "图像生成 / Metal 权重映射",
        "level": "DEC 14 · 非今日发布",
        "title": "stable-diffusion.cpp｜昨天未补齐的Metal mmap对齐修复已合入",
        "summary": "相较12/14日报新增：当晚22:29合入#2598。设备buffer内不满足8字节对齐的F16/BF16权重改为复制到对齐buffer，其余仍映射；这正是昨天流式writer修复之外的独立loader条件。",
        "why": "作者Apple M5/32GB、SDXL Base F16、768×768、15步、Euler a、seed42测试：旧mmap相对非mmap图像PSNR4.86dB，新分支像素一致。MIT，需含该提交的源码构建或之后构建；Mac Metal最直接受益。检查也覆盖CUDA/Vulkan设备buffer，但作者未测二者。复制会减少可直接映射的权重，不保证零拷贝或更省内存；该32GB测试机不是最低内存要求，本日报未复测。",
        "source": "https://github.com/leejet/stable-diffusion.cpp/pull/2598",
        "meta": [
          "昨晚22:29合入",
          "补足昨日已说明的限制",
          "作者M5验证 / CUDA与Vulkan未测"
        ]
      },
      {
        "category": "图像生成 / CPU 权重卸载",
        "level": "DEC 14 · 非今日发布",
        "title": "stable-diffusion.cpp｜页锁定内存不够，保留RAM权重并回收注册",
        "summary": "昨晚23:03合入#2615。CUDA/HIP按需注册CPU卸载权重与合并LoRA缓存，注册OOM时回收空闲、低优先级注册再重试；取消注册保留RAM中的数据。还把双缓冲上传暂存路径扩展到CUDA/HIP。",
        "why": "适合显存不足、依赖CPU offload的桌面用户。MIT，需CUDA/HIP匹配驱动和主分支构建；尽可能用512MiB权重块细化回收，每传输队列最多两个64MiB暂存槽。--max-ram同时统计registered与pageable权重，取消页锁定不会释放同量普通RAM；暂存增加CPU复制，分配失败时上传仍可能阻塞。PR没有端到端速度或显存最低值，不能写成“大模型立刻快一倍”。",
        "source": "https://github.com/leejet/stable-diffusion.cpp/pull/2615",
        "meta": [
          "昨晚23:03合入",
          "CUDA / HIP / offload",
          "RAM驻留和页锁定分开看"
        ]
      },
      {
        "category": "本地 LLM 推理 / Vulkan FP8",
        "level": "DEC 15 · 主分支合入",
        "title": "llama.cpp｜Vulkan原生FP8矩阵乘法进入主分支",
        "summary": "北京时间20:08合入#33830，原生FP8权重×激活矩阵乘法面向AMD RDNA4与NVIDIA Ada及更新架构，并简化非原生FP8设备的反量化路径。与昨天Adreno OpenCL改动是不同后端。",
        "why": "作者Nemotron-3-Nano-4B-FP8、pp512、batch2048/ub512、三次均值：Radeon AI PRO R9700由4024.84到8064.06 tok/s，RTX3090非原生路径4272.13到5677.03。前者是prefill而非decode；3090没有因此获得原生FP8。MIT，Windows/Linux需Vulkan SDK/驱动和含提交的构建，模型权重许可另查；PR未给统一显存门槛或全模型质量结论。算子中位耗时也不能与整模型三次均值混算，未本机复测。",
        "source": "https://github.com/ggml-org/llama.cpp/pull/33830",
        "meta": [
          "今日20:08合入",
          "RDNA4 / Ada+原生路径",
          "作者基准 / 不是生成速度"
        ]
      },
      {
        "category": "FPGA / SystemVerilog 事件调度",
        "level": "DEC 15 · 主分支合入",
        "title": "Verilator｜后来开始等待的进程，不再吞掉已有触发",
        "summary": "北京时间02:11合入#9538。旧实现中新动态wait会清空共享fired状态，导致先前waiter漏掉尚未求值的触发。现在用模型级计数与每事件fire ticket，waiter比较自己保存的计数，不再清事件状态。",
        "why": "适合class方法含@event、动态event handle及多线程仿真的验证项目。主分支源码+C++工具链；仓库提供LGPL-3.0文本，具体文件授权依声明。线程触发使用锁/原子计数，附动态等待和TSan竞态回归；持有开始等待时选定的event handle。未给吞吐改进，不涉及器件支持、综合资源或Fmax。建议先跑自身event小例和线程回归，本次只核验源码，未编译仿真。",
        "source": "https://github.com/verilator/verilator/pull/9538",
        "meta": [
          "今日02:11合入",
          "动态wait / fire ticket",
          "语义与竞态修复 / 非综合优化"
        ]
      },
      {
        "category": "具身智能 / CAN 机械臂遥操作",
        "level": "DEC 15 · 主分支合入",
        "title": "LeRobot｜MakerMods Metal Arm接入，公开故障保持与实体测试边界",
        "summary": "北京时间21:18合入#4369：6关节+夹爪、7个Damiao电机，支持单/双臂follower与重力补偿leader。Linux SocketCAN、每臂独立1Mbit/s经典CAN接口；需metal依赖、24V供电及URDF，首次下载或本地指定。",
        "why": "Apache-2.0代码开放；本次是硬件控制接入，没有发布新VLA权重/训练数据，摄像头按视觉任务另配，算力与整套硬件成本未明确。作者12/10实体单臂测试约98Hz、悬停误差<0.7°；测试基于重基前提交，作者说明Metal包后续仅三行import变化。新MotorBridge路径的双臂、leader遥操作和CAN断链尚未重跑，不能把mock的763通过/39跳过当全硬件验证。电机无刹车/无CAN超时，断链保留末命令，软件停止不等于断力矩，官方要求硬件急停；未实机运行。",
        "source": "https://github.com/huggingface/lerobot/pull/4369",
        "playUrl": "https://github.com/huggingface/lerobot/blob/main/docs/source/metal.mdx",
        "playLabel": "硬件、安装与故障行为",
        "meta": [
          "今日21:18合入",
          "实体单臂与mock结果分开",
          "双臂 / leader / 断链新路径待复测"
        ]
      },
      {
        "category": "浏览器游戏 / 铲雪驾驶",
        "level": "趣味发现 / 非今日发布",
        "title": "Sneckdowner｜先把邻居埋住，再收钱帮忙铲出来",
        "summary": "扮演不太厚道的铲雪司机，把雪推到车道堵住邻居，再收“紧急救援费”。雪堆留在你推到的位置，要算路线、档位和刮板角度，别把自己也埋住。北京时间12/14首发，建议约30分钟，官方亦标半小时一局。",
        "why": "官方HTML5页有免费运行入口和可选支持；电脑键盘WASD驾驶、空格/F升降刮板、Q/E转角、Z/X换档，R熄火重启、U脱困。手机触屏未列，需联网加载，离线/账号/存档未确认；如有本地存档可能随浏览器数据清除。作者披露AI辅助代码/视听；three.js/Rapier的开源许可不等于整款游戏开源，游戏源码/授权未确认。只核验作者页面，未试玩。",
        "source": "https://feralworlds.itch.io/sneckdowner",
        "sourceLabel": "作者游戏页",
        "playUrl": "https://feralworlds.itch.io/sneckdowner",
        "playLabel": "在线玩",
        "meta": [
          "约30分钟",
          "桌面 / 键盘 / 免费入口",
          "未试玩 / 源码未确认"
        ]
      },
      {
        "category": "浏览器游戏 / 暴风雪节奏",
        "level": "趣味发现 / 非今日发布",
        "title": "The Weather Outside is Swingin’｜越劝你别出门，越要踩着拍子回家",
        "summary": "在发光彩绘玻璃般的世界里，跟着歌曲穿过越来越糟的冬季风暴赶回家过节。每首歌带来新的天气与挑战，喜剧感来自你坚持无视预警。12/14首发，建议先留5–10分钟尝一首，这是体验预算。",
        "why": "Godot HTML5公开运行入口，未列强制付费；支持来源页而非第三方下载站。作者未在页上说明具体键位/触屏支持，优先桌面浏览器，进入游戏后查看操作。需联网加载，离线、账号和保存机制未确认；源码与许可未确认，披露AI辅助代码/图像/声音/文本。没有实际试玩或确认音游延迟表现。",
        "source": "https://spideysensei.itch.io/the-weather-outside-is-swingin",
        "sourceLabel": "作者游戏页",
        "playUrl": "https://spideysensei.itch.io/the-weather-outside-is-swingin",
        "playLabel": "在线玩",
        "meta": [
          "5–10分钟体验预算",
          "HTML5 / 操作需进游戏确认",
          "未试玩 / 非今日首发"
        ]
      },
      {
        "category": "浏览器游戏 / 隐藏规则解谜",
        "level": "趣味发现 / 非今日发布",
        "title": "CELLS｜不给教程，点几下自己发现规则",
        "summary": "一个故意不解释的抽象数字/格子谜题。作者只提示每次点击都有含义、有终点，而且不用把数字刷到三位数。适合喜欢自己试出规则、能接受一开始摸不着头脑的人。北京时间12/14首发，建议10–15分钟。",
        "why": "Unity HTML5公开Run game入口，未列强制收费。页面明确提及点击，鼠标优先；完整键位和手机触屏未确认。初始需联网，离线、账号与进度保存未确认，不保证随关随开；源码/授权未确认。作者标无生成式AI；本日报未试玩，不转述评论为自己验证的可解性。",
        "source": "https://draelent.itch.io/cells",
        "sourceLabel": "作者游戏页",
        "playUrl": "https://draelent.itch.io/cells",
        "playLabel": "在线解谜",
        "meta": [
          "10–15分钟体验预算",
          "桌面 / 点击 / 不剧透",
          "未试玩 / 保存机制未确认"
        ]
      },
      {
        "category": "浏览器游戏 / 林间绘画",
        "level": "趣味发现 / 非今日发布",
        "title": "What a View｜在树林里找三块画布，随便画点什么",
        "summary": "林间散步，停在三块画布前画眼前风景，也可以画任何想画的东西。12/14首发；适合不想拼手速或分数的十分钟休息。作者称Windows下载版观感更好，这是作者描述，未做画面对比。",
        "why": "HTML5在线入口，另有45MB Windows包、Name your own price。WASD移动、E互动，鼠标左键画/右键擦；下载版F2截图。手机未列支持；网页需联网，下载版完整离线、账号和作品持久保存未确认，重要作品先截图。源码/许可证未确认，作者标无生成式AI；未下载或试玩，不保证浏览器存储不会清除。",
        "source": "https://mister-coolest.itch.io/what-a-view",
        "sourceLabel": "官方页面与Windows下载",
        "playUrl": "https://mister-coolest.itch.io/what-a-view",
        "playLabel": "在线玩 / 官方下载",
        "meta": [
          "10分钟起",
          "HTML5 + Windows / 键鼠",
          "自定价 / 未下载未试玩"
        ]
      }
    ],
    "deepDive": {
      "title": "“故障保持”不等于安全停机：读机器人驱动要追到电机命令",
      "text": "Metal Arm接入的长期价值在于它公开了控制边界。电机没有刹车和CAN超时，正常disconnect会先以不超过30°/s回到折叠位，验证稳定后才关力矩；故障或回位中断则保持当前位置并留力矩。CAN真的断开时软件连保持命令也发不出去，电机延续末命令。这里没有一个通用“退出=安全”状态。与只看遥操作演示相比，应分别核对正常退出、异常、SIGTERM、断链和硬件急停，而且实体单臂、mock和旧总线双臂结果要分开。建议下一步先读MetalMotorsBus与MitController状态转换，列每种退出路径能否发送命令、是否关力矩，再参考官方回归制定台架测试；本日报没有机器人，未验证任何实体动作，也不将本次驱动接入当新VLA能力。",
      "source": "https://github.com/huggingface/lerobot/pull/4369"
    },
    "noise": "判断：本日容易被高估的是“FP8支持=所有显卡所有模型都翻倍”与“合入机器人驱动=整套平台已可靠”。Vulkan数字有特定显卡、模型、batch和prefill条件；Metal Arm有明确未重跑的硬件路径。主分支合入只是采用起点，不能替代本机质量/速度测试或实体故障验证。"
  },
  {
    "date": "2026-12-14",
    "label": "DEC 14",
    "pulse": "今天更值得看的是可核验的部署细节：时序超分提供PyTorch与ONNX两条路径，手机推理清理不用的内存，RTL工具修复增量编译与活动统计。主分支接入、实测硬件和完整兼容性仍是三件不同的事。",
    "metrics": [
      {
        "value": "9",
        "label": "今日条目"
      },
      {
        "value": "6",
        "label": "本地可部署"
      },
      {
        "value": "0",
        "label": "具身进展"
      },
      {
        "value": "2",
        "label": "FPGA / EDA"
      }
    ],
    "items": [
      {
        "category": "超分辨率 / 时序视频模型",
        "level": "近期核验 / 非今日首发",
        "title": "T-HEART｜13帧输入，离线×2时序超分",
        "summary": "HF元数据确认仓库12月10日创建、北京时间12月14日07:06更新，不能称今日首发。模型约16.6M参数，13帧窗口输出中心帧，提供fidelity/perceptual/natural权重与场景切分推理脚本；Apache-2.0，适合离线视频增强。",
        "why": "作者12段留出视频、训练匹配退化测试：perceptual为31.25dB/LPIPS0.116，bicubic29.46/0.278，不泛化到所有实拍。PyTorch的360×640×13约3.1GiB峰值是在12GB GPU测得；ONNX仅预制180×320静态图，较大图因注意力中间量在12GB卡失败。运动blend会做两次模型计算，非实时方案。需torch/numpy/safetensors/ffmpeg或ORT，最低系统内存未给，我未运行。",
        "source": "https://huggingface.co/Phips/T-HEART",
        "meta": [
          "非今日首发 / 今日metadata更新",
          "×2 / PyTorch / 静态ONNX",
          "作者基准 / 未本机复测"
        ]
      },
      {
        "category": "超分辨率 / 视频对比工具",
        "level": "DEC 14 · 主分支提交",
        "title": "stable-diffusion.cpp｜视频超分结果可与输入滑块对比",
        "summary": "北京时间01:48提交627d257，为RelayVSR和SeedVR2视频超分模板增加compare输入标注，Web UI可把输出与输入视频做滑块对比；两个视频按结果的时间线与音轨播放。",
        "why": "适合检查修复细节和跨帧稳定性的本地用户。MIT代码，需含该提交的server/Web UI与匹配模型；该工具本身不要求新GPU，实际推理硬件取决于超分模型。只是对比交互，不新增模型权重或客观画质成绩。输入与输出若帧率/时长不同需确认同步，不能只挑一帧下结论；本日报只核验diff，未启动网页或播放视频。",
        "source": "https://github.com/leejet/stable-diffusion.cpp/commit/627d25774f28b1f7e5f2bc13a6465b0bf1ef5cce",
        "meta": [
          "今日01:48提交",
          "RelayVSR / SeedVR2模板",
          "结果时间线 / 音轨"
        ]
      },
      {
        "category": "图像生成 / Safetensors 导出",
        "level": "DEC 14 · 主分支合入",
        "title": "stable-diffusion.cpp｜流式导出修复header与tensor对齐",
        "summary": "北京时间01:25合入#2599。流式writer将header补空格到8字节倍数，tensor按元素大小从大到小排，使offset符合元素对齐。作者SDXL Base F16转换例：原来2515个tensor全部奇数offset，修复后不对齐数为0。",
        "why": "适合转换权重或使用mmap loader的人。MIT，主分支代码；后端无关，只改流式writer，另一个write_safetensors_file未动。作者Apple M5与Python safetensors0.8检查通过，非mmap渲染像素一致；F16元素对齐不等于Metal映射所需8字节对齐，Metal --mmap仍依赖另一个loader修复。没有速度/峰值内存成绩，不能把文件格式修复宣传成推理加速。",
        "source": "https://github.com/leejet/stable-diffusion.cpp/pull/2599",
        "meta": [
          "今日01:25合入",
          "流式writer / 元素对齐",
          "Metal mmap仍有独立条件"
        ]
      },
      {
        "category": "本地 LLM 推理 / Adreno OpenCL",
        "level": "DEC 14 · 主分支合入",
        "title": "llama.cpp｜删闲置334MiB，再复用xmem GEMM缓冲",
        "summary": "北京时间07:43相邻合入#34312与#34509。前者删除不再使用的Adreno权重转置缓冲；Galaxy S23/Adreno740、Android17例中backend初始化GPU内存391→57MiB。后者跨调用复用xmem packed权重与image scratch，避免反复分配。",
        "why": "MIT代码，适合可构建Android/OpenCL后端的人，非现成一键App。内存数据是S23测试；预填充提速来自另一台X2-90、Gemma4-E4B Q4_K_M、ub512三轮交错测试，中位数1225.1→1415.6 token/s，ub256不变。不能合成同机收益，也不是生成token速度。grow-only缓存保留见过的最大临时区直至context结束，不能声称所有路径总内存都少334MiB；S23算子测试仍有已有容差失败。",
        "source": "https://github.com/ggml-org/llama.cpp/pull/34312",
        "playUrl": "https://github.com/ggml-org/llama.cpp/pull/34509",
        "playLabel": "xmem scratch复用与独立基准",
        "meta": [
          "今日07:43合入",
          "两组设备 / 两种指标",
          "Android构建 / 权重许可另查"
        ]
      },
      {
        "category": "FPGA / Verilator 增量编译",
        "level": "DEC 14 · 主分支合入",
        "title": "Verilator｜类声明分文件，减少小改动触发全量C++重编",
        "summary": "北京时间03:40合入#8972，将runtime class与__Vclpkg分离；此前类声明可经Syms/PCH间接到达全部生成文件，改动一个header就可能让整个设计ccache失效。现在按需要include，减少受影响翻译单元。",
        "why": "适合使用大量SystemVerilog class、反复改验证代码的人。需源码构建、C++工具链与既有ccache；许可证依仓库文本。类内含header systemc段时会退回接近旧行为，implementation systemc或$c仍需在对应文件include所有类。PR没给耗时表，不能沿用12月8日out-of-line构造函数的RISCV-DV成绩；这项针对增量编译，不是仿真吞吐、器件支持、资源或Fmax提升。",
        "source": "https://github.com/verilator/verilator/pull/8972",
        "meta": [
          "今日03:40合入",
          "PCH / include / ccache",
          "特定SystemC情况回退"
        ]
      },
      {
        "category": "FPGA / SAIF 活动统计",
        "level": "DEC 13 · 非今日发布",
        "title": "Verilator｜SAIF时长从每个文件的首个sample算起",
        "summary": "12月13日23:26北京时间合入#9595。相同100–189时间区间，新writer旧结果189、重新打开旧writer结果90，现在均为89；重开时还取一次完整sample，避免跨文件不变的常量被记录成零。",
        "why": "适合分段导出活动数据、供后续功耗分析的验证用户。与昨天dumpoff/dumpon支持不同，本次修统计窗口基准。主分支采用需启用相应trace并检查自身SAIF文件，许可证依仓库。例中89是最后与首次sample的时间差，不能擅自改写为采样次数或具体ns；没有证明最终芯片功耗变低，也不是综合资源修复。",
        "source": "https://github.com/verilator/verilator/pull/9595",
        "meta": [
          "首sample / 文件边界",
          "常量完整采样",
          "不等于功耗改善"
        ]
      },
      {
        "category": "本地游戏 / 复古恐怖短篇",
        "level": "趣味发现 / 非今日发布",
        "title": "12 Days of Madvent｜十二夜，十二个PS1风格小噩梦",
        "summary": "Haunted PS1社区的恐怖日历，从12月13日至平安夜每天解锁一篇不同团队的短作。12月13日发布，Windows启动器包约3.1GB。建议一次留20–30分钟，这是体验预算，非每篇确认通关时长。",
        "why": "官方免费完整合集，仅列Windows；键位依各短篇，未确认通用手柄/触屏。解锁和更新所需联网、账号及完整离线支持未明确，别把下载版当保证全程离线。源码/授权未确认，作者标无生成式AI；适合喜欢低多边形恐怖氛围的人。未下载或试玩，存档机制依各篇，更新前留意备份。",
        "source": "https://hauntedps1.itch.io/madvent6",
        "sourceLabel": "官方合集页",
        "playUrl": "https://hauntedps1.itch.io/madvent6",
        "playLabel": "官方下载",
        "meta": [
          "20–30分钟起",
          "Windows / 恐怖合集",
          "未下载 / 未试玩"
        ]
      },
      {
        "category": "浏览器游戏 / 落块采矿",
        "level": "趣味发现 / 非今日发布",
        "title": "Dropdeep｜掉下去的是方块，挖矿的是胡子工人",
        "summary": "选TNT、矿工或机器形状落进矿井，再标记岩石让工人开挖，收益换升级。免费Demo含完整第一关THE PIT和部分技能树/小街机。12月10日发布，12月13日有玩法调整日志；建议20–30分钟。",
        "why": "官方HTML5页可玩，支持简繁中文等22语言。鼠标选形状/标记岩石，A/D移动、空格旋转、S落下、C暂存，可改键；手机未列支持。初始需联网，离线、账号和存档未确认，完整版费用未确认。作者说明为Demo，不承诺全部关卡免费；当前页面说明与更新日志可能有差异，以实际版本为准。源码/许可证未确认，AI辅助代码/文案，未实际试玩。",
        "source": "https://jonwarnernet.itch.io/dropdeep",
        "sourceLabel": "作者页面",
        "playUrl": "https://jonwarnernet.itch.io/dropdeep",
        "playLabel": "免费在线Demo",
        "meta": [
          "20–30分钟",
          "桌面 / 鼠标键盘",
          "中文 / 未实际试玩"
        ]
      },
      {
        "category": "浏览器游戏 / 交通时序解谜",
        "level": "趣味发现 / 非今日发布",
        "title": "The Crossing｜想走到学校，先和红绿灯斗智斗勇",
        "summary": "看灯序、赶窗口，过一条故意设计得让人抓狂的马路。失败本身就是笑点，另附关卡编辑器可自建更刁钻的路口。12月10日发布，建议只玩5–10分钟换脑，不适合此刻想彻底放松的人。",
        "why": "官方HTML5有嵌入游戏与可选支持入口，未列强制购买。仅键盘：WASD/方向键，P暂停、R重试、F全屏，电脑浏览器优先。需联网加载，离线、账号和存档未确认；源码/许可证未确认，作者披露AI辅助代码、图像与声音。未实际试玩，不把作者称每关可过当本次通关验证。",
        "source": "https://sara-hu-lihua.itch.io/the-crossing",
        "sourceLabel": "作者页面",
        "playUrl": "https://sara-hu-lihua.itch.io/the-crossing",
        "playLabel": "在线玩",
        "meta": [
          "5–10分钟",
          "电脑 / 仅键盘",
          "未实际试玩"
        ]
      }
    ],
    "deepDive": {
      "title": "内存优化要看生命周期：删废缓冲与缓存复用不是同一个结论",
      "text": "llama.cpp今日两项Adreno改动看似都在“省内存”，机制却不同。删除从未再读的转置缓冲，是固定backend开销减少；Galaxy S23初始化391→57MiB的差额可直接对应334MiB。xmem优化则把每次分配变成context级grow-only缓存，以较长生命周期换取较少队列停顿，见过的最大packed F16权重会一直保留。它可能改善预填充，却不必降低驻留内存；两项还用不同设备验证。建议在同一模型、同一后端构建下记录四个时间点：初始化、权重加载后、prefill后与卸载后；另测峰值、prefill与decode，不把缓存留存误判成泄漏，也别把减少分配误写成“内存一定更少”。本日报未构建或运行Android程序。",
      "source": "https://github.com/ggml-org/llama.cpp/pull/34509"
    },
    "noise": "判断：今天最应滤掉的是把内存数字、预填充吞吐与生成速度拼成一个“手机全面加速”结论。两组Adreno测试硬件不同，grow-only缓存还有生命周期成本；SAIF时长修正同样只让统计更正确，不代表实际电路更省电。"
  },
  {
    "date": "2026-12-13",
    "label": "DEC 13",
    "pulse": "本地视觉推理继续补齐低内存失败路径：VAE编码能分块重试，H3稳定中间形状以复用工作区；仿真和服务端也在把错误从“卡死或退出”变成可诊断、可验证的状态。",
    "metrics": [
      {
        "value": "8",
        "label": "今日条目"
      },
      {
        "value": "4",
        "label": "本地可部署"
      },
      {
        "value": "1",
        "label": "具身进展"
      },
      {
        "value": "1",
        "label": "FPGA / EDA"
      }
    ],
    "items": [
      {
        "category": "图像生成 / VAE 分块重试",
        "level": "DEC 13 · 主分支合入",
        "title": "stable-diffusion.cpp｜VAE编码分配失败时缩小tile重试",
        "summary": "北京时间14:40合入#2556，把此前仅用于decode的分块重试扩展到encode，并调整discard_graph中工作区与张量缓存的释放顺序。作者在Adreno850端侧FLUX.2-klein应用发现：整帧encode拿不到连续工作区时，分块其实能完成。",
        "why": "适合低显存设备和手机端集成开发者。MIT代码，模型权重许可另查；作者应用内验证原先失败的encode能以tile完成，另报275构建目标通过，但没有host侧分配失败复现或广泛GPU对照。未给手机型号、RAM门槛或输出画质指标。与12月7日的H3 token分块不同，这是VAE编码路径；需更新包含提交的构建，记录触发重试前后的tile、峰值内存和输出，不当作所有OOM都可恢复。",
        "source": "https://github.com/leejet/stable-diffusion.cpp/pull/2556",
        "meta": [
          "今日14:40合入",
          "Adreno850应用内验证",
          "未本机运行 / 无通用内存下限"
        ]
      },
      {
        "category": "视频生成 / CUDA 工作区复用",
        "level": "DEC 13 · 主分支合入",
        "title": "stable-diffusion.cpp｜H3固定timestep形状，复用CUDA临时缓冲",
        "summary": "北京时间14:29合入#2605。MiniMax-H3改用四个固定timestep行，保持各采样步modulation形状稳定；分段执行时复用精确大小的CUDA scratch，修正容量检查把缓存临时区同时算作idle和pending的问题。",
        "why": "适合在显存受限环境运行H3的人。MIT，需含提交的CUDA构建与匹配模型。相较先前token分块或Sol-Attn，本次调整形状和分配策略，不引入新权重量化或画质承诺。作者目标是减少步边界GPU空闲，但PR没有GPU型号、VRAM峰值、速度或输出对照数字，不能宣布已证实提速倍数。建议固定同一工作流，观察逐步时延和分配日志；本日报未做模型实测。",
        "source": "https://github.com/leejet/stable-diffusion.cpp/pull/2605",
        "meta": [
          "今日14:29合入",
          "固定形状 / scratch缓存",
          "无量化基准"
        ]
      },
      {
        "category": "FPGA / 仿真波形控制",
        "level": "DEC 13 · 主分支提交",
        "title": "Verilator｜$dumpoff与$dumpon开始控制实际波形输出",
        "summary": "北京时间00:42提交0207a71。此前被忽略的dumpoff/dumpon现在控制trace：关闭时输出未知值后停止记录，恢复时做完整dump；real和event没有未知态，保持不变。VCD、FST与SAIF路径都有相应改动。",
        "why": "适合长测试中只保存关键时间段波形的RTL验证用户。证据是官方提交diff与文档改动，未本机编译；需开trace并使用包含提交的版本，源码许可依仓库。关闭与恢复在执行时间末尾生效，不能直接理解为暂停仿真；SAIF关闭期间不积累activity。没有波形文件大小或仿真速度测量，也没有器件、资源或Fmax变化。建议先用开关前后有翻转的小例子检查边界。",
        "source": "https://github.com/verilator/verilator/commit/0207a71900ec931471239dc4b6805a5c8dcd39d2",
        "meta": [
          "今日00:42提交",
          "VCD / FST / SAIF",
          "只控制trace / 不暂停仿真"
        ]
      },
      {
        "category": "具身智能 / 吸盘抓取仿真",
        "level": "DEC 13 · 主分支提交",
        "title": "Isaac Lab｜Newton吸盘放到Isaac Sim夹具attachment点",
        "summary": "北京时间14:29提交356ed16。prim_path可选择Isaac Sim surface-gripper prim，在每个attachment点创建一个cup；也可继续选刚体tool，在tool_offset放单cup。每cup四个柔性pad，共享tool的seal stiffness和force limits。",
        "why": "适合把既有Isaac Sim吸盘夹具资产迁到Newton仿真的人。实际配置文档仍限制payload恰好一个box collider，不能据此泛化到任意物体。加入import exclusion避免相关joint进入Newton导入；具体稳定性须按资产验证。当前读到的提交没有实体机器人、传感器、硬件成本、成功率或性能基准，也没有新增权重/数据集。源码、资产和后端许可分别核对，算力门槛未给，本日报未运行仿真。",
        "source": "https://github.com/isaac-sim/IsaacLab/commit/356ed16b8f183862b580468c61b37e659ebc14f9",
        "meta": [
          "仿真 / 非实体结果",
          "attachment点 / 多cup",
          "单box collider限制仍在"
        ]
      },
      {
        "category": "本地多模态推理 / 输入容错",
        "level": "DEC 13 · 主分支合入",
        "title": "llama.cpp｜短音频和非法图像tile配置不再abort服务",
        "summary": "北京时间20:29合入#34578。作者对照中，1/80/300采样点WAV此前让llama-server转录进程退出，现在返回HTTP400且health仍200；320采样点对照仍正常。非法mmproj preproc_max_tiles配置由SIGABRT改为清晰拒绝加载。",
        "why": "适合向llama-server暴露音频/视觉入口的本地服务开发者。MIT代码，需更新到提交；这是错误隔离修复，不新增转录质量、吞吐或模型硬件能力。采样点数不是毫秒，PR未给这里的采样率，不能把阈值直接写成时长。CLI也改为干净错误；服务仍需自己的请求校验、超时和资源限制。CPU/GPU、RAM和量化取决于原模型，未给本项最低配置；未本机复测。",
        "source": "https://github.com/ggml-org/llama.cpp/pull/34578",
        "meta": [
          "今日20:29合入",
          "HTTP400 / health保持存活",
          "采样点数不等于毫秒"
        ]
      },
      {
        "category": "浏览器游戏 / 水流放置经营",
        "level": "趣味发现 / 非今日发布",
        "title": "GLUGTOWN 2｜疏通山城排水，让洪水变成动力",
        "summary": "山坡上每层街区都积水，拿耙子清排口、拨闸门，把水送过水车磨坊与水泵，逐区修复城镇。12月12日发布，十区与15个水工挑战；建议先玩免费Demo15–20分钟，完整版作者预计约3小时。",
        "why": "网页Demo只含首区、下一段瀑布和首个挑战；完整版下载至少3.99美元，不把网页当全内容。鼠标移动耙子/点击闸门，G翻最近闸门，键盘还有地图与帮助。Windows/macOS/Linux可在浏览器打开下载的index.html，作者称离线、无广告；手机输入未明确。支持存档代码迁移，账号要求未确认；源码与许可证未确认，AI辅助，未购买、下载或试玩。",
        "source": "https://kqmigqkqri.itch.io/glugtown-2",
        "sourceLabel": "作者页面",
        "playUrl": "https://kqmigqkqri.itch.io/glugtown-2",
        "playLabel": "免费Demo / 完整版3.99美元",
        "meta": [
          "15–20分钟起",
          "网页Demo / 本地HTML",
          "未实际试玩"
        ]
      },
      {
        "category": "创意编程 / 风场纸飞机",
        "level": "趣味发现 · 付费模板",
        "title": "Wind Scribble｜画一阵风，带纸飞机过关",
        "summary": "把绘制风的机制做成十关HTML5纸飞机解谜，带星星/墨水系统、14个sprite和封面。作者12月13日北京时间发布的公告将其定位为可学习改造的starter kit；建议先看项目页，再决定是否花15–30分钟拆玩法与代码。",
        "why": "最低5.99美元，原始HTML5模板下载，不是已确认的免费在线试玩。作者页经文本获取可读，浏览器研究工具直接打开失败；具体鼠标/触屏、账号及完整离线流程未测试。页面许可允许商业/非商业游戏项目使用，禁止原文件转售/再分发，属于定制授权而非宽松开源。程序化图像与代码有AI辅助，本日报未购买或运行。",
        "source": "https://heinz26.itch.io/wind-scribble",
        "sourceLabel": "作者页面 / 付费模板",
        "playUrl": "https://heinz26.itch.io/wind-scribble",
        "playLabel": "查看模板与许可",
        "meta": [
          "5.99美元 / 十关",
          "可读源码 / 非开源授权",
          "未购买 / 未试玩"
        ]
      },
      {
        "category": "浏览器游戏 / 在线派对淘汰赛",
        "level": "趣味发现 · 今日上线",
        "title": "Wiggleheads｜淘汰后还能扔机关搅局",
        "summary": "32个大头角色跑跳、俯冲、抢位，四轮后决出冠军；出局变Meddler向剩余玩家投机关，空位由标记BOT的电脑补齐。官方标12月13日上线，约5分钟一场，支持四人party或私人房间。",
        "why": "官方免费浏览器游戏，无账号也可玩，必须联网；电脑WASD/方向键、空格跳、Shift俯冲、F抓取，手机横屏用摇杆按钮，也列手柄。作者称无现实货币购买，页面有统计/个性化广告cookie选项，可按偏好拒绝；不能当离线或无追踪项目。源码及许可未确认；研究工具直接打开失败，已读取官方网页文字，但未进入对局、未验证匹配或手机性能。",
        "source": "https://nixcapegames.com/game/wiggleheads",
        "sourceLabel": "官方游戏页",
        "playUrl": "https://nixcapegames.com/game/wiggleheads",
        "playLabel": "在线玩",
        "meta": [
          "约5分钟 / 场",
          "电脑 / 手机 / 手柄",
          "必须联网 / 未实际试玩"
        ]
      }
    ],
    "deepDive": {
      "title": "VAE重试要同时管理tile和缓存生命周期",
      "text": "本次stable-diffusion.cpp把VAE encode的分配失败交给已有的分块重试机制，关键不是无条件重复整帧任务，而是在能缩小tile的路径继续；模型或非分配错误仍需单独诊断。PR同时改discard_graph的工作区和缓存释放顺序，说明失败恢复不仅是“try/catch再跑”：若旧图张量仍引用已释放调度器缓冲，下一个图可能在第一次错误之后再出第二次故障。作者在Adreno850应用中验证了encode由失败变成tile完成，但未提供host复现和多设备画质/时延曲线。建议保留首次失败日志、实际tile尺寸、后端、模型/VAE与内存峰值；恢复后比较边缘/拼接区域和最终输出，确认不是只消除了报错。不要把端侧应用内一次成功扩展成所有OOM均可恢复。本日报未运行该应用或模型。",
      "source": "https://github.com/leejet/stable-diffusion.cpp/pull/2556"
    },
    "noise": "判断：自动重试和工作区缓存最容易被包装成“低内存问题已解决”。能分块不代表任何模型都能装下，缓冲复用也没有自动证明速度、功耗或画质提升。今天没有基准的项只报告机制，手机端证据也只限作者列出的设备与路径。"
  },
  {
    "date": "2026-12-12",
    "label": "DEC 12",
    "pulse": "今天的实用进展更偏可靠性：LTX修首尾帧缩图，DGL能从输出媒体恢复配方，Agent避免轮询失败后重复提交付费任务。比起再看一次速度演示，先让生成结果可复现、失败可定位。",
    "metrics": [
      {
        "value": "8",
        "label": "今日条目"
      },
      {
        "value": "4",
        "label": "本地可部署"
      },
      {
        "value": "1",
        "label": "具身进展"
      },
      {
        "value": "1",
        "label": "FPGA / EDA"
      }
    ],
    "items": [
      {
        "category": "视频生成 / 关键帧预处理",
        "level": "DEC 12 · 主分支合入",
        "title": "stable-diffusion.cpp｜LTX首尾帧缩小改用抗锯齿Lanczos",
        "summary": "北京时间03:03合入#2586。LTX首帧和末帧在中心裁剪后若需缩小，改用抗锯齿Lanczos；放大仍为nearest-neighbor，draft与hires两个pass统一同一预处理，相关DGL示例与指南同步更新。",
        "why": "适合拿高分辨率图片做首尾帧视频的人。MIT代码，模型许可另查；需包含该提交的构建，Windows/Linux/macOS是否可用依已有后端。它修的是输入缩图，不是超分模型，也不增加权重或显存承诺；PR无画质指标、GPU基准或延迟对照。建议保留文字、细线和高频纹理参考图，固定seed/尺寸比较预处理与最终视频，别将采样随机性当滤波效果。本日报未运行模型。",
        "source": "https://github.com/leejet/stable-diffusion.cpp/pull/2586",
        "meta": [
          "今日03:03合入",
          "缩小 / 抗锯齿 / draft与hires",
          "放大路径不变"
        ]
      },
      {
        "category": "图像生成 / DGL 工作流复现",
        "level": "DEC 12 · 主分支合入",
        "title": "stable-diffusion.cpp｜把输出图片或视频拖回去，重开DGL脚本",
        "summary": "北京时间02:56合入#2582。Studio/DGL结果可查看、复制源脚本或作为draft重开；DGL工作区支持拖入含脚本的图片/视频，两页都接受.dgl文件，覆盖未保存工作前确认。CLI与server共享metadata读取，并加入MP4支持。",
        "why": "适合保存参数配方、复现生成工作流的人。MIT，本地主分支即可采用，不需要新GPU；推理内存仍随原模型。这是媒体元数据功能，不保证转码/社交平台保留脚本，也不保证复现所需权重版本与seed都可取得。DGL内建media::read_metadata被移除，旧脚本需核对兼容性；CLI仍有文本/JSON报告。分享前检查脚本是否包含私有提示或路径，本次未运行媒体导入。",
        "source": "https://github.com/leejet/stable-diffusion.cpp/pull/2582",
        "meta": [
          "今日02:56合入",
          "图片 / 视频 / MP4元数据",
          "旧DGL builtin移除"
        ]
      },
      {
        "category": "FPGA / VHDL PSL 解析",
        "level": "DEC 11 · 非今日发布",
        "title": "GHDL｜PSL重复次数可解析以整数开头的表达式",
        "summary": "12月11日14:53北京时间提交d96624d。解析重复上界时不再看到首个整数就直接结束，而是先解析表达式，纯整数字面量保留PSL数字表示；也补上universal integer运算解析及部分重复范围语义检查。",
        "why": "适合在VHDL-2008里写PSL断言的人。新增issue3547综合回归涵盖a[*2 + 1 * 2]、a[*2 ** 2 to 6]、等次与goto重复等形式。采用需含提交的GHDL源码构建与自己的断言回归；许可证依仓库文本。证据为实际diff和新增测试，不是我本机测试结果；无器件支持、资源、时序或Fmax变化，不把解析支持写成硬件性能升级。",
        "source": "https://github.com/ghdl/ghdl/commit/d96624d112e0179232bd9040bdaf83f21e10d7cf",
        "meta": [
          "PSL / VHDL-2008",
          "带运算的重复边界",
          "新增回归 / 未本机编译"
        ]
      },
      {
        "category": "具身智能 / NIST 装配仿真",
        "level": "DEC 12 · 主分支合入",
        "title": "Isaac Lab｜NIST示例增加Steel与完整SDF碰撞",
        "summary": "北京时间09:28合入#9177，NIST demo可选newton_steel，加入link级重力补偿、扩大constraint容量，并为有限collider启用SDF；MJWarp仍默认。作者RTX5090、4096环境headless计时，Steel2761→4914、MJWarp4459→12829 environment steps/s。",
        "why": "适合测试装配接触与多环境吞吐的人，仅仿真，没有实体机器人或传感器新验证。该吞吐固定seed1701、100步预热+500步计时，Newton d31603ff5与MuJoCo/MJWarp3.17。另报Steel全SDF在小样本3/4首episode成功，但用Newton-alphaNIST与4.x，不能与吞吐混成同配置结果；4096环境全episode成功率未测。41项检查通过334跳过，文档构建另有导入错误。显存和硬件成本未给，版本、资产与许可须核对。",
        "source": "https://github.com/isaac-sim/IsaacLab/pull/9177",
        "meta": [
          "RTX5090 / 仿真",
          "吞吐与成功率版本不同",
          "大规模成功率未验证"
        ]
      },
      {
        "category": "编码 Agent / 付费任务重试",
        "level": "DEC 12 · 主分支合入",
        "title": "OpenCode｜转录轮询失败，不再重建已启动的付费任务",
        "summary": "北京时间11:06合入#70304。以排队转录为例：上传成功、提交付费job成功，随后状态GET反复503，旧外层one-shot重试会再POST创建job。现在复用每attempt HTTP请求计数，第二次请求之后不再触发外层重提，返回错误。",
        "why": "适合接入AssemblyAI等排队后端的Agent开发者。初次上传失败和单请求inline转录仍可按原逻辑重试；作者加了三条TestClock回归并重复10次、类型检查和lint通过。主分支修复不等于稳定包已覆盖，也不是所有外部任务都具备幂等性。采用需更新代码并核对provider路径，源码许可依仓库；外部API仍需账号/联网/付费。本条关注实际成本与失败恢复，不宣称Agent自主能力提升。",
        "source": "https://github.com/anomalyco/opencode/pull/70304",
        "meta": [
          "今日11:06合入",
          "防重复付费提交",
          "上传前重试 / 轮询后报错"
        ]
      },
      {
        "category": "浏览器游戏 / 魔方放置增量",
        "level": "趣味发现 / 非今日发布",
        "title": "Twisty Infinity｜看魔方自动复原，堆成一个宇宙",
        "summary": "买下的魔方会自己打乱、逐步复原，产出Twisty再买更多，最后触发宇宙重置与自动化树。近期0.4.0与12月11日页面更新，不是今日首发；建议先花5–10分钟看是否喜欢，再决定长期挂机。",
        "why": "网页入口无商店/广告；Android有可选商店和奖励广告，Windows0.4.0下载至少2美元约14MB。鼠标点击/拖动/滚轮，手机触控缩放，英韩语；支持离线收益和存档导入导出，但离线收益不代表网页可离线启动。账号/完整离线运行未确认，源码与许可未确认；仍在开发，重要存档先导出。作者披露AI辅助，未实际试玩。",
        "source": "https://soodarong.itch.io/twisty-infinity",
        "sourceLabel": "作者页面",
        "playUrl": "https://soodarong.itch.io/twisty-infinity",
        "playLabel": "网页或官方发行入口",
        "meta": [
          "5–10分钟起",
          "网页 / Android / Windows",
          "下载收费差异已注明 / 未试玩"
        ]
      },
      {
        "category": "浏览器游戏 / 炼金物理合并",
        "level": "趣味发现 / 非今日发布",
        "title": "Cauldron Pop｜把小球煮浮起来，解开锅底死局",
        "summary": "投下11阶炼金光球，连锁合并升温触发BOIL上升气流，让小球越过大球，再用彩虹催化剂接连锁。12月10日发布，12月11日有BOIL机制更新日志。建议玩5–10分钟。",
        "why": "HTML5官方页直接运行，作者称不需注册；页面未列强制购买，商业白标授权与玩家体验分开。桌面鼠标瞄准点击，或A/D加空格；手机拖动瞄准、松手投球。联网加载，离线和存档未确认；源码与许可证未确认，作者60fps宣传未由本次验证。AI辅助代码/图像/文案，未实际试玩。",
        "source": "https://forgebitstudio.itch.io/cauldron-pop",
        "sourceLabel": "作者页面",
        "playUrl": "https://forgebitstudio.itch.io/cauldron-pop",
        "playLabel": "在线玩",
        "meta": [
          "5–10分钟",
          "桌面 / 手机",
          "未实际试玩"
        ]
      },
      {
        "category": "浏览器游戏 / 回合弹射战斗",
        "level": "趣味发现 / 非今日发布",
        "title": "Oddeep海怪乱弹｜借三次反弹，把海星镖送进掩体后",
        "summary": "中文介绍完整的海底回合对战：先走格子再扔飞盘，用瞄准线找反弹路径，三次以上反弹命中有神弹定格。八关一局，跨关保留血量、选新飞盘/被动/回血，超时会转实时无限模式。12月9日发布，建议10–15分钟。",
        "why": "Godot HTML5早期试玩，官方页有Run game，未列强制购买；推荐电脑鼠标，作者明确手机未测试。鼠标瞄准、左键投掷，WASD或右键格子走位，1–3/滚轮换飞盘。作者说明会匿名上传游玩遥测，需要联网，不作为隐私优先离线游戏推荐；账号和存档支持未确认。源码/许可证未确认，AI辅助，未实际试玩，留意自己的飞盘也会反弹伤到自己。",
        "source": "https://shanghaiyixing.itch.io/oddeep-monster-ricochet",
        "sourceLabel": "作者页面",
        "playUrl": "https://shanghaiyixing.itch.io/oddeep-monster-ricochet",
        "playLabel": "在线试玩",
        "meta": [
          "10–15分钟",
          "电脑 / 中文介绍",
          "含匿名遥测 / 未试玩"
        ]
      }
    ],
    "deepDive": {
      "title": "付费异步任务的重试边界：轮询失败不是创建失败",
      "text": "OpenCode修复展示了常见的副作用陷阱：一次业务调用包含上传、创建付费job、轮询多个HTTP请求。外层统一重试虽然方便，却可能在job已经创建之后再提交一次。这里的保守修复用每attempt的请求次数阻止第二次请求之后的外层重提，同时保留上传前失败与inline路线的重试。它不是完整幂等协议：没有证明所有provider都返回可恢复job ID，也没有保证网络断开时能判断远端是否接受提交。更稳的集成应在可用时保存provider job ID、把create与poll拆开，并优先恢复轮询；仅在供应商支持时使用幂等键。这些是工程建议，而非本PR已实现的能力。下一步可用模拟503测试“提交次数始终为1”、上传前失败可重试、已有job可恢复；本日报没有调用任何付费API。",
      "source": "https://github.com/anomalyco/opencode/pull/70304"
    },
    "noise": "判断：今天要警惕把数千环境吞吐和少量episode成功率拼成“已能大规模可靠装配”。NIST两组结果使用不同Newton/MuJoCo版本，大规模完整episode成功率尚未测，更没有实体机器人新验证。把测试范围拆开，比只看2.88倍数字更有用。"
  },
  {
    "date": "2026-12-11",
    "label": "DEC 11",
    "pulse": "今天值得尝试的是有边界的工程优化：ComfyUI用CUDA Graphs降低CPU发射开销，采样器提前释放中间量；机器人侧开始给出可下载动作与策略，但仿真回放、离线计时和实体成功率仍须分开看。",
    "metrics": [
      {
        "value": "8",
        "label": "今日条目"
      },
      {
        "value": "3",
        "label": "本地可部署"
      },
      {
        "value": "2",
        "label": "具身进展"
      },
      {
        "value": "1",
        "label": "FPGA / EDA"
      }
    ],
    "items": [
      {
        "category": "图像生成 / CUDA Graphs",
        "level": "DEC 11 · 主分支合入",
        "title": "ComfyUI｜LTX 2.5、Qwen Image与Krea2可选CUDA Graphs",
        "summary": "北京时间10:09合入#17964，新增--fast diffusion_graphs，复用capture/prefetch基础设施，面向CPU执行和kernel launch开销拖慢GPU的场景。作者RTX5090、Linux、Ryzen9600X降频至2GHz，LTX2.5 NVFP4 256²×25帧温运行示例，总执行5.56→2.41秒。",
        "why": "适合现有CUDA生图/视频用户，GPL-3.0代码，需包含提交的版本并显式启用。该示例不是正常频率CPU的通用倍速。作者另报5090/Linux、5080/3060/5060 Windows覆盖，50对开关对照、100次执行与97项单测通过；其中forced offload也有检查。显存取决于模型/形状，不能据5060 8GB子集推断所有工作流可装入8GB；输出一致性为作者报告，我未运行。与12月8日的异步多工作流调度是不同机制。",
        "source": "https://github.com/Comfy-Org/ComfyUI/pull/17964",
        "meta": [
          "今日10:09合入",
          "显式开启 / CUDA",
          "示例CPU刻意降频"
        ]
      },
      {
        "category": "图像生成 / 采样器显存管理",
        "level": "DEC 11 · 主分支合入",
        "title": "ComfyUI｜15种采样器提前释放上一步张量",
        "summary": "北京时间04:53合入#18354。单次评估采样器原来把上一步denoised、d等临时张量留到下一次模型forward峰值；现在在最后一次使用后释放。带CFG的euler存活latent级张量7→5，dpmpp_3m_sde为12→7。",
        "why": "适合卡在显存边缘的图像/长视频工作流。GPL-3.0，主分支更新后按原采样设置比较；不改权重精度，也不承诺所有采样器受益，heun和dpmpp_2m_sde表中不变。作者Direct3D-V3 1024示例称euler少247MiB、dpmpp_3m_sde少617MiB，但未列GPU型号。SamplerCustom仍须保留x0输出，因此收益不同；这是峰值张量生命周期变化，不能当整个模型显存下降同等比例。",
        "source": "https://github.com/Comfy-Org/ComfyUI/pull/18354",
        "meta": [
          "今日04:53合入",
          "生命周期 / 非量化",
          "部分采样器不变"
        ]
      },
      {
        "category": "FPGA / iCE40 BRAM 初始化",
        "level": "DEC 10 · 非今日发布",
        "title": "Yosys｜BRAM INIT位重排不再扩散未知位",
        "summary": "12月10日18:14北京时间提交8737ac2，将ice40 BRAM初始化4096位向量重排中的XOR delta swaps改成带mask的移位/OR。旧公式可能让单个x扩散到本应确定的位；新增bug6598回归，检查SB_RAM40_4K的INIT_0映射。",
        "why": "适合用Yosys综合Lattice iCE40带初始化存储器的人。证据为实际diff和新增测试，未本机编译；需要包含该提交的源码版本，按自身工具链和许可文本使用。建议保留0/1/x混合INIT做技术映射对照，并检查确定bit是否保持。没有新器件支持、LUT/BRAM占用、时序或Fmax结果，不把语义修复写成性能提升；昨天GHDL signed resize的修复与此独立。",
        "source": "https://github.com/YosysHQ/yosys/commit/8737ac27172db419417b9dfb3511ee7b031baf70",
        "meta": [
          "iCE40 / SB_RAM40_4K",
          "INIT未知值传播",
          "附回归 / 无性能数字"
        ]
      },
      {
        "category": "具身智能 / 双足动作跟踪",
        "level": "DEC 11 · 主分支合入",
        "title": "Isaac Lab｜MicroDuck单动作跟踪附参考与预训练策略",
        "summary": "北京时间09:52合入#9056，新增Isaac-Motion-Tracking-MicroDuck，使用Newton MuJoCo Warp和MicroDuck BAM执行器，共享动作加载/观测/PPO框架，默认Hip-hop Shuffle参考。PR给出npz动作、pt checkpoint与预览视频，Train/Play都有命令。",
        "why": "适合研究小型双足动作重定向和跟踪奖励的人。代码、参考与策略入口明确，比只看舞蹈视频更可复现；参考重定向自SOMA Retargeter的BONES样本，保留NVIDIA Sample Data Evaluation License，不自动等于宽松数据授权。作者仅报4环境全片回放与两次PPO更新烟雾检查；未声明真实MicroDuck测试、相机传感器或硬件成本。需rsl-rl/video与匹配Newton环境，GPU/内存门槛未给。本日报未下载或训练。",
        "source": "https://github.com/isaac-sim/IsaacLab/pull/9056",
        "meta": [
          "仿真 / 非实体结果",
          "参考npz + 策略pt",
          "数据许可单独检查"
        ]
      },
      {
        "category": "具身智能 / 视频动作推理",
        "level": "DEC 10 · 非今日发布",
        "title": "LeRobot Praxis｜预计算计划跳过无用的末步视频解码",
        "summary": "12月10日23:19北京时间合入#5684，使precompute_context计划与采样器一致：不返回预测视频时，末Euler步跳过decoder，动作不引导时也不做无用unguided pass。作者H10080GB、BF16、15Hz循环中，droid补充计划575→360ms，SO101为1.47→1.19秒。",
        "why": "适合使用Praxis预计算动作窗口的人。对照为8次refill中位数；droid用了噪声相机帧，SO101用了双640×480记录帧，非实体闭环新成绩。计划仅提前一tick约67ms，大部分计算仍发生在停顿内，不能宣称整个控制循环都到15Hz。return_prediction=true保持原视频路径，无配置/checkpoint变化，动作逐bit一致为作者报告；CPU167通过3跳过、H100170通过。代码和权重授权分开核对，未给消费GPU最低配置。",
        "source": "https://github.com/huggingface/lerobot/pull/5684",
        "meta": [
          "H10080GB / BF16",
          "离线帧计时 / 非实体验证",
          "预测视频开关影响收益"
        ]
      },
      {
        "category": "浏览器游戏 / Python 数独求解",
        "level": "趣味发现 / 非今日发布",
        "title": "Multi-Dimension Sudoku｜从4×4到16×16，边玩边看逻辑推导",
        "summary": "自选棋盘大小、符号和五档难度，能记候选数、逐步提示、动画看求解，也能粘贴导入和复制题目。Python引擎通过Pyodide在浏览器运行，12月10日发布这个网页版本；建议先玩5–10分钟。",
        "why": "作者页有HTML5入口，未列强制购买。桌面键盘/鼠标、手机数字优先触屏模式；首次需加载WASM引擎，之后生成与求解本地运行，完整离线与账号要求未确认。作者链接的Python源码仓库为MIT，但网页包装是否完整包含在当前仓库尚未核对，不能把全部网页资产直接等同MIT。源码链接另附，未实际试玩，存档机制未确认。",
        "source": "https://github.com/yonatank93/Sudoku",
        "sourceLabel": "Python源码 / MIT",
        "playUrl": "https://yonatank93.itch.io/multi-dimension-sudoku",
        "playLabel": "在线玩",
        "meta": [
          "5–10分钟",
          "桌面 / 手机",
          "未实际试玩"
        ]
      },
      {
        "category": "浏览器游戏 / 单键引力街机",
        "level": "趣味发现 / 非今日发布",
        "title": "Lueur｜按住吸火星，松手把雪花推走",
        "summary": "只有一个键：按住把周围物体吸来，松开把它们推远。火星续命，雪和冰雹灭火，靠时机把亮光留在冬夜。12月10日发布，作者设计每局2–4分钟，还有每日同一片天空。",
        "why": "免费网页，可选支持；空格、鼠标或手指按住/松开，手机竖屏优先，英法语。最佳成绩存浏览器，清站点数据可能丢失。作者称约120KB、无广告追踪及额外联网资源；首次仍需网页加载，离线未验证，账号要求未明确。源码/许可证未确认，AI辅助设计代码声音等；作者bot测试不等同本次试玩，未实际试玩。",
        "source": "https://mikadilo.itch.io/lueur",
        "sourceLabel": "作者页面",
        "playUrl": "https://mikadilo.itch.io/lueur",
        "playLabel": "在线玩",
        "meta": [
          "2–4分钟 / 局",
          "桌面 / 手机竖屏",
          "未实际试玩"
        ]
      },
      {
        "category": "浏览器游戏 / 防洪策略",
        "level": "趣味发现 / 非今日发布",
        "title": "Dykereeve｜堆沙袋、挖低洼地，保住潮水里的村庄",
        "summary": "白天分配沙袋、挖沟和水闸，夜里看水按地势涌入；保住宅、保粮田还是把水排向邻村，每个选择会留下后果。五片湿地，带每日潮汐与Gentle模式。12月10日发布，建议留15–25分钟。",
        "why": "完整网页版与Windows官方下载，自行定价；作者称Windows可离线且免安装，无广告商店或计时付费。鼠标/键盘管理，触屏转视角缩放，完整手机操作未验证；英语/德语。三槽每日自动存档，浏览器数据清除前留意保存。账号要求未确认，three.js的MIT许可不代表游戏本体开源，源码/授权未确认。未下载或实际试玩。",
        "source": "https://infihollow.itch.io/dykereeve",
        "sourceLabel": "作者页面",
        "playUrl": "https://infihollow.itch.io/dykereeve",
        "playLabel": "在线玩或官方下载",
        "meta": [
          "15–25分钟起",
          "网页 / Windows",
          "未实际试玩"
        ]
      }
    ],
    "deepDive": {
      "title": "CUDA Graphs对谁快：先找CPU发射开销，再看温运行",
      "text": "ComfyUI本次为三类模型增加可选capture/replay，目标是降低反复从CPU发射GPU kernel的开销。作者示例把Ryzen9600X降至2GHz搭配RTX5090，以凸显CPU/GPU不匹配：总执行5.56→2.41秒，采样迭代率1.71→5.23it/s。采样迭代率和整条流水线时延是两种量，不能交换百分比。图捕获也有学习/分配阶段，不能把温运行结果用作首次启动时间；形状、CFG、STG与卸载路径变化都可能触发不同捕获行为。作者给多卡开关成对回归与输出一致性，说明兼容性证据比单一截图更完整，但没有逐卡统一性能表。建议固定版本、seed、形状和模型量化，分别记录冷启动、捕获后温运行、峰值显存和输出，最后再比较正常CPU频率下收益。本日报未运行这些基准。",
      "source": "https://github.com/Comfy-Org/ComfyUI/pull/17964"
    },
    "noise": "判断：最该过滤的是把局部计时直接宣传成端到端或实体能力。CUDA采样迭代率不等于整条工作流加速比；H100离线记录帧的refill缩短，不等于消费卡或真实机器人都能以15Hz稳定闭环。先看条件、输入与失败路径，再看数字。"
  },
  {
    "date": "2026-12-10",
    "label": "DEC 10",
    "pulse": "视觉生成迎来更实质的新接入：Ideogram 4.6 dev同时进入Python与C++推理生态，Sol-Attn也有了CUDA可选路径；落地前仍要分清模型许可、量化权重格式与实际验证硬件。",
    "metrics": [
      {
        "value": "8",
        "label": "今日条目"
      },
      {
        "value": "4",
        "label": "本地可部署"
      },
      {
        "value": "1",
        "label": "具身进展"
      },
      {
        "value": "1",
        "label": "FPGA / EDA"
      }
    ],
    "items": [
      {
        "category": "图像生成 / 参考图编辑",
        "level": "DEC 10 · 主分支接入",
        "title": "Ideogram 4.6 dev｜12步生成，多参考编辑接入两个后端",
        "summary": "北京时间02:08，Diffusers #15555加入9.28B flow-matching模型、Qwen3-VL文本编码器与参考图条件，默认12步、无CFG。02:52，stable-diffusion.cpp #2565也加入单/多参考编辑与CLI、Web UI配方。适合做本地文字排版、参考图编辑与LoRA实验的人。",
        "why": "官方模型卡：BF16/FP8/NF4下载包约38/21/14GB，含文本编码器等；量化方案称可装入24GB GPU，但FP8/NF4当前不支持Diffusers，不能混用两条安装说明。代码Apache-2.0（C++后端MIT），权重单独许可且HF gated，需接受条款并登录；API托管需另行协议。Diffusers需main、transformers>=5.18，snapback需OpenCV；作者真实权重BF16端到端验证在MI350X，未完成消费卡offload及2K/4K验证。我未下载或运行。",
        "source": "https://github.com/huggingface/diffusers/pull/15555",
        "playUrl": "https://huggingface.co/ideogram-ai/Ideogram-4.6-dev",
        "playLabel": "官方模型卡 / 权重与许可",
        "meta": [
          "今日02:08 / 02:52接入",
          "24GB为官方量化方案声明",
          "主分支 / 非一键安装"
        ]
      },
      {
        "category": "图像生成 / Sol-Attn 推理",
        "level": "DEC 09 · 非今日发布",
        "title": "stable-diffusion.cpp｜CUDA扩散层可选择Sol-Attn",
        "summary": "12月9日23:16北京时间合入#2558。新增--attn-type diffusion=sol：以BF16块摘要路由与近似，选中块用INT8 token级注意力，再按softmax权重合并；不支持的层回退FlashAttention。H3条件KV前缀始终参与token级注意力。",
        "why": "适合已有兼容CUDA环境、愿意做输出对照的人。MIT代码，权重许可另查；Sol图超设备预算会重试分块FlashAttention。这是注意力算法与精度路径，不等同于权重量化，也不是昨天Metal kernel的通用加速。PR未给GPU型号、显存下限、速度曲线或完整画质对照，不引用其他项目的倍速。采用需含该提交的构建、确认实际走Sol而非回退，并固定seed/步数/分辨率核对文字和细节。",
        "source": "https://github.com/leejet/stable-diffusion.cpp/pull/2558",
        "meta": [
          "CUDA兼容层 / 可回退",
          "BF16摘要 + INT8计算",
          "无本次量化性能证据"
        ]
      },
      {
        "category": "FPGA / VHDL 综合语义",
        "level": "DEC 09 · 非今日发布",
        "title": "GHDL｜缩短signed resize时保留原始符号位",
        "summary": "12月9日14:26北京时间提交f20eff1，修复综合numeric_std.resize(signed,...)缩位的符号处理。实际diff新增专用Synth_Numeric_Std_Resize：缩位结果拼接原始最高符号位与低W-1位，扩位继续走signed resize；后续提交加入#3542回归测试。",
        "why": "适合用GHDL综合有符号定点数据通路的VHDL用户。应按numeric_std.resize语义理解，不能简单当截取最低W位，更不是饱和运算。需源码构建并对照RTL仿真与综合网表，重点测正负数、缩位与扩位；没有器件支持、LUT/DSP资源、Fmax或完整回归成绩新数据，本日报未编译。许可证依GHDL仓库文本；这项可能影响硬件行为，更新后应重跑自己的算术用例。",
        "source": "https://github.com/ghdl/ghdl/commit/f20eff147d7cb76a5ea5777c900669bfc895ea1a",
        "meta": [
          "numeric_std / signed",
          "综合正确性 / 非性能升级",
          "未本机运行工具链"
        ]
      },
      {
        "category": "具身智能 / USD 物理单位",
        "level": "DEC 10 · 主分支合入",
        "title": "Isaac Lab｜引用USD资产时转换长度与质量单位",
        "summary": "北京时间10:39合入#9486。add_usd_reference在variant选定后，把metersPerUnit/kilogramsPerUnit与stage不一致的资产用stage上的修正表达式转换，保留原文件引用；除几何缩放，还处理质量、惯量、关节限制、驱动目标等标准USD物理量。",
        "why": "适合导入不同来源机器人/物体资产的仿真用户。后端专有属性、实例内物理属性与up-axis不转换，会警告；过去手工抵消单位的scale需要移除。作者67项基础检查通过，Newton以m/kg、mm/kg、mm/g三份同一机器人对照13类数组及240步轨迹一致；Kit-mode未本地运行。只证明仿真单位一致性，没有实体测试或新权重/数据。需主分支与匹配资产版本，硬件和许可依后端；单位metadata本身若错，转换仍会忠实地产生错误尺寸。",
        "source": "https://github.com/isaac-sim/IsaacLab/pull/9486",
        "meta": [
          "今日10:39合入",
          "标准USD物理量 / 部分属性不转换",
          "仿真 / 非实体结果"
        ]
      },
      {
        "category": "本地 LLM 推理 / AMD RDNA2",
        "level": "DEC 10 · 主分支合入",
        "title": "llama.cpp｜RDNA2七至八路量化解码切换kernel",
        "summary": "北京时间07:14合入#34209。Q4_K/Q5_K在ne11>=7时改用MMQ，此前7–8列仍走MMVQ。作者RX6600M、ROCm6.4.4、六个1.5B–7B模型对照，8路聚合解码提升13–64%；Qwen2.5-Coder7B Q4_K_M为98.95→162.58 token/s。",
        "why": "适合AMD本地多请求服务与batched推理。MIT，模型许可另查；这是8序列合计吞吐，不能当单人聊天速度，batch1–6基本不变。仅测试RX6600M，gfx1030构建并用了HSA_OVERRIDE_GFX_VERSION=10.3.0；未验证6800/6900或APU。基线218c576，4进程/构建中位数、交错运行，后续rebase后2883项MUL_MAT通过；小矩阵局部可能反而慢。内存/显存仍随模型和上下文决定，没有通用最低配置。",
        "source": "https://github.com/ggml-org/llama.cpp/pull/34209",
        "meta": [
          "今日07:14合入",
          "Q4_K / Q5_K / 8路合计",
          "RX6600M单卡证据"
        ]
      },
      {
        "category": "浏览器游戏 / 时间分身解谜",
        "level": "趣味发现 / 非今日发布",
        "title": "Time Rewind Puzzle｜让过去的自己替你踩开关",
        "summary": "走一段路后倒带，留下重复旧动作的分身，再和它配合收水晶、压开关、走到终点。12关分三章，后期加入传送门，最多36星。12月9日发布，建议先玩10–15分钟。",
        "why": "官方免费网页，可选捐赠；方向键/WASD、触屏或鼠标操作，桌面和触屏入口均有说明。最佳成绩存浏览器，清站点数据可能丢失；需联网加载，离线和账号要求未明确。源码/许可证未确认，作者披露AI辅助代码与文案。未实际试玩。",
        "source": "https://sochiegames.itch.io/trp",
        "sourceLabel": "作者页面",
        "playUrl": "https://sochiegames.itch.io/trp",
        "playLabel": "在线玩",
        "meta": [
          "10–15分钟",
          "键盘 / 触屏",
          "未实际试玩"
        ]
      },
      {
        "category": "浏览器游戏 / 落沙蚁群沙盒",
        "level": "趣味发现 / 非今日发布",
        "title": "TERRAFORGE｜用水、熔岩和炸药给蚂蚁开路",
        "summary": "落沙物理加蚁群搬运：挖隧道、造黑曜石、排水或爆破，让蚂蚁运粮、采矿和脱困。作者列出战役、每日挑战及7张沙盒图和4个存档槽。12月9日发布，建议先折腾15–20分钟。",
        "why": "官方HTML5页有Run game入口。鼠标选工具拖动，右键挖掘，滚轮调笔刷；键盘空格暂停，手机触屏长按工具，横屏更合适。加载需联网，账号、离线与存档位置未确认。页面提及Colony Pass和装饰物，但费用/解锁条件未说明，不假定全部免费；先看实际界面再决定。源码与许可未确认，未实际试玩。",
        "source": "https://spasmihalev.itch.io/terraforge",
        "sourceLabel": "作者页面",
        "playUrl": "https://spasmihalev.itch.io/terraforge",
        "playLabel": "查看在线入口",
        "meta": [
          "15–20分钟",
          "鼠标 / 触屏",
          "费用细节未确认 / 未试玩"
        ]
      },
      {
        "category": "浏览器游戏 / 停车滑块解谜",
        "level": "趣味发现 / 非今日发布",
        "title": "Lot Shuffle｜把红车从160座停车场里挪出来",
        "summary": "车只能沿自身车道滑动，腾出红车的出口；160关按四档难度全部开放，部分关能用一次拖车。支持撤销、重置、消耗一星的下一步提示，还有每日同题。12月9日发布，建议3–5分钟一关。",
        "why": "作者声明无账号、无广告、游玩中不发网络请求，进度留在浏览器；首次仍需加载网页，离线未验证。鼠标拖动/手机滑动，键盘空格选车、方向键移动；车身纹理辅助辨色。官方页可运行及可选支持。HTML源码另在作者Gumroad提供，价格与授权未确认，不能直接称开源。作者披露AI辅助代码/图像/文案，未实际试玩；清站点数据前留意存档。",
        "source": "https://tuongtnh.itch.io/lot-shuffle",
        "sourceLabel": "作者页面",
        "playUrl": "https://tuongtnh.itch.io/lot-shuffle",
        "playLabel": "在线玩",
        "meta": [
          "3–5分钟 / 关",
          "桌面 / 手机",
          "源码另售情况需查 / 未试玩"
        ]
      }
    ],
    "deepDive": {
      "title": "同一模型接入两种后端：先核对组件与权重格式",
      "text": "Ideogram 4.6 dev在Diffusers与stable-diffusion.cpp同时可用了，但兼容的组件组合并不相同。Python接入提供标准/模块化流水线、参考编辑、snapback及LoRA训练例子；C++接入复用Ideogram4 transformer与Qwen3-VL，增加4.6参考条件、归一化和调度，并给INT8 ConvRot与FLUX.2 VAE示例。不能只按模型名相同就交换checkpoint或沿用最低显存。Diffusers作者的实权重端到端对照只有5个BF16案例且在MI350X，模型CPU/group offload连magic-prompt LoRA未完整验证。建议先固定版本，直接短提示做一张低分辨率图，再做同一参考图编辑，最后加提示增强或量化；分别记录各组件大小、峰值显存、总时延与参考区域保留效果。不要把官方原生量化方案的24GB声明自动转移到Diffusers。本日报未运行这些推理或训练例子。",
      "source": "https://github.com/huggingface/diffusers/pull/15555"
    },
    "noise": "判断：今天容易被高估的是“12步模型=低成本随便部署”。步数少不能抵消9B级生成器、视觉语言文本编码器、参考token和VAE的成本；权重可下载也不等于无限制商业托管。另一项需过滤的是多序列吞吐：AMD例子162.58 token/s是8路合计，不能当单请求生成速度。"
  },
  {
    "date": "2026-12-09",
    "label": "DEC 09",
    "pulse": "端侧推理的进展开始落到具体后端：Metal修2D卷积与注意力自动选择，Hexagon补算子覆盖；同时，仿真观测与Agent插件权限的正确性比笼统的速度宣称更值得先检查。",
    "metrics": [
      {
        "value": "8",
        "label": "今日条目"
      },
      {
        "value": "4",
        "label": "本地可部署"
      },
      {
        "value": "1",
        "label": "具身进展"
      },
      {
        "value": "1",
        "label": "FPGA / EDA"
      }
    ],
    "items": [
      {
        "category": "图像生成 / Metal 后端",
        "level": "DEC 09 · 主分支合入",
        "title": "stable-diffusion.cpp｜Apple GPU加速2D VAE并稳定选择flash attention",
        "summary": "北京时间01:22合入#2551，为2D卷积IM2COL、连续拷贝和转置增加Metal扩展kernel。作者M2 Max 38核GPU、32GB、Release构建对照：SDXL1024²的VAE解码9.7→4.5秒，SD1.5的512²解码2.48→1.06秒；同注意力设置下输出逐字节一致。",
        "why": "适合Apple Silicon本地生图用户。MIT代码，模型许可单独核对；需含该提交的SD_METAL=ON构建，32GB是测试设备而非最低要求。另一个今日合入#2550让M1及后续Apple GPU的auto不再依赖小探针计时，避免在噪声中选错注意力；显式flash/off不变。两项效果要分开归因：2D优化不覆盖Wan的3D卷积，跨PR总时延不能当单项成绩。量化随模型而定，本日报未运行模型。",
        "source": "https://github.com/leejet/stable-diffusion.cpp/pull/2551",
        "playUrl": "https://github.com/leejet/stable-diffusion.cpp/pull/2550",
        "playLabel": "注意力自动选择改动",
        "meta": [
          "今日01:19 / 01:22合入",
          "M2 Max / 32GB测试",
          "非Wan 3D VAE加速"
        ]
      },
      {
        "category": "本地 LLM 推理 / Hexagon DSP",
        "level": "DEC 09 · 主分支合入",
        "title": "llama.cpp｜Hexagon为Inkling 2 Mini补齐算子与小K优化",
        "summary": "北京时间09:12合入#34144，含indexed-bias flash attention、tiny-K HVX kernel、HMX路径K补齐、SSM_CONV分块及FP16 lowering等改动。作者Hexagon v81 QRD参考设备、24GB DDR、IQ4_NL权重与32K上下文配置示例：4079 token预填充340.90 token/s，127次生成12.20 token/s。",
        "why": "适合有对应高通硬件、愿意交叉构建和adb部署的端侧开发者。MIT代码，模型权重授权另查；这是开发脚本示例，不是手机应用商店一键安装。24GB测试内存不是最低需求证明，32K是上下文配置，不是实际32K输入基准。未给手机温度、功耗、持续长输出或普通机型对照。作者提到后续减少padding词表缓冲的PR尚在计划，不把其性能算进本次。",
        "source": "https://github.com/ggml-org/llama.cpp/pull/34144",
        "meta": [
          "今日09:12合入",
          "Hexagon v81 / 24GB参考机",
          "IQ4_NL / 4K实际输入"
        ]
      },
      {
        "category": "FPGA / SVA 断言编译",
        "level": "DEC 09 · 主分支合入",
        "title": "Verilator｜删除SVA自动机中的重复guard条件",
        "summary": "北京时间00:15合入#9471。throughout、bounded always的时间guard此前重复加在作用域内每条NFA边上；现在保留边的guard集合，在lowering时只加入源状态尚不能推出的条件，并让图统一持有表达式。",
        "why": "适合断言密集的SystemVerilog验证工程。作者意图是不改变行为、缩小生成C++；没有提供本项构建秒数或仿真速度数字，不沿用昨天#9478类构造优化的RISCV-DV成绩。采用门槛是源码构建、C++工具链与自有SVA回归，许可依仓库文本。无新增器件支持、综合资源或Fmax数据，VHDL用户只有经混合验证流程时才直接相关。",
        "source": "https://github.com/verilator/verilator/pull/9471",
        "meta": [
          "今日00:15合入",
          "throughout / bounded always",
          "无量化提速声明"
        ]
      },
      {
        "category": "具身智能 / 关节力传感仿真",
        "level": "DEC 09 · 主分支合入",
        "title": "Isaac Lab｜锁定Newton修复，Ant不再因关节力观测复位失败",
        "summary": "北京时间08:42合入#9454，锁定Newton release-1.9分支提交cdd7d297，而非缺少该修复的v1.9.0rc1标签。Kamino此前拒绝BODY_PARENT_F，导致Isaac-Ant及Direct任务reset失败；修复后关节力通道有真实测量值，策略输入仍为60维。",
        "why": "仅仿真进展，没有实体机器人、新传感器硬件、新权重或数据集。作者对12环境、CPU与CUDA各reset后10步检查，观测有限且力非零；GPU用了CUDA graph，CPU为eager。旧策略此前接收历史零值，训练收敛和现有策略行为尚未评估，维度不变不代表语义兼容。需精确lockfile、匹配后端和现有仿真环境，显存/内存及组件许可依配置；本项不是普通依赖升级凑数，而是可复现的任务启动修复。",
        "source": "https://github.com/isaac-sim/IsaacLab/pull/9454",
        "meta": [
          "今日08:42合入",
          "仿真 / 非实体结果",
          "观测语义变化 / 未评估训练"
        ]
      },
      {
        "category": "编码 Agent / 插件权限",
        "level": "DEC 09 · 主分支合入",
        "title": "OpenCode｜plugin.use按npm实际安装目标检查权限",
        "summary": "北京时间09:50合入#69172。旧策略检查经最后一个@截断的spec，npm却安装完整spec，别名、本地路径或远程来源可能与allow/deny检查目标不一致。现在用npm安装解析结果检查真实包名、绝对路径或远程saveSpec。",
        "why": "适合维护受管编码Agent插件策略的团队。deny *下git/URL插件需精确来源allow，不能依赖URL通配符作为边界；原有配置需检查兼容性。作者24/24回归、类型检查通过，未声明CVE编号或稳定版覆盖。需含该提交的构建，许可依仓库核对；插件安装可能联网执行代码，策略检查并不替代工作区隔离、命令授权或失败回滚。没有AI任务质量或成本基准，不把权限修复称自主能力提升。",
        "source": "https://github.com/anomalyco/opencode/pull/69172",
        "meta": [
          "今日09:50合入",
          "安装目标 / allow-deny一致",
          "主分支 / 稳定包覆盖需查"
        ]
      },
      {
        "category": "浏览器游戏 / 树懒侦探",
        "level": "趣味发现 / 非今日发布",
        "title": "Slothville Mysteries｜慢吞吞侦探找回午睡钟",
        "summary": "午睡节的大钟被偷了，树懒侦探Pip得靠点击找线索破案。角色慢，周围世界却照常运行，松软树懒加传统点击解谜很适合换换脑子。12月8日发布，建议先体验10–15分钟；作者称单次可通关，未给准确时长。",
        "why": "HTML5作者页有Run game与可选支持入口，未列强制购买。点击交互，推荐桌面鼠标，手机触屏适配未确认。需联网加载，账号要求、离线与存档未确认；源码与许可证未确认。作者披露代码/图像有AI辅助。未实际试玩。",
        "source": "https://abrightmoore.itch.io/slothville-mysteries-1",
        "sourceLabel": "作者页面",
        "playUrl": "https://abrightmoore.itch.io/slothville-mysteries-1",
        "playLabel": "在线玩",
        "meta": [
          "约10–15分钟起",
          "HTML5 / 点击解谜",
          "未实际试玩"
        ]
      },
      {
        "category": "浏览器游戏 / 法术推箱解谜",
        "level": "趣味发现 / 非今日发布",
        "title": "The Puzzling Wizard｜八种法术，只能同时记住两种",
        "summary": "在相连的塔楼房间里推箱、施法、破坏巫妖命匣。70多个手工房间、六层塔、八种法术与无限撤销，选哪两种带进房间也是谜题。北京时间12月8日发布，v1.1.1；建议先玩20–30分钟，完整探索作者预计数小时。",
        "why": "官方HTML5入口与约190MB Windows下载；页面未列强制购买。方向键移动，1/2施法，Z撤销，M地图，可改键，英语；手机不作为已支持平台。网页需联网加载，Windows离线与账号要求未确认。Godot引擎不等于游戏开源，源码/授权未确认；披露AI辅助代码。关卡编辑器可分享自建塔楼，本次未下载、未试玩。",
        "source": "https://freezebeam.itch.io/the-puzzling-wizard",
        "sourceLabel": "作者页面",
        "playUrl": "https://freezebeam.itch.io/the-puzzling-wizard",
        "playLabel": "在线玩或官方下载",
        "meta": [
          "20–30分钟起",
          "HTML5 / Windows",
          "未实际试玩"
        ]
      },
      {
        "category": "浏览器游戏 / 树根连通解谜",
        "level": "趣味发现 / 非今日发布",
        "title": "Signal Orchard｜旋转树根，把每棵树接回金色种子",
        "summary": "旋转格子，连接所有树且不留悬空端点，棋盘从4×4长到8×8。网页先玩五个免费关卡，完整100关通过官方自行定价下载。12月7日发布，建议5–10分钟。",
        "why": "点击/触屏或键盘，带撤销、重置和每关三次提示。作者明确称下载版无需账号或联网；本日报未下载验证，ZIP内容与跨平台兼容性未检查，不能视作已审计开源软件。网页需联网加载，存档机制未确认，清理站点数据前留意进度；源码与许可证未确认，作者披露AI辅助代码和图像。未实际试玩。",
        "source": "https://waqasjawaid.itch.io/signal-orchard",
        "sourceLabel": "作者页面",
        "playUrl": "https://waqasjawaid.itch.io/signal-orchard",
        "playLabel": "在线试玩或查看下载",
        "meta": [
          "5–10分钟",
          "网页5关 / 下载100关",
          "未实际试玩"
        ]
      }
    ],
    "deepDive": {
      "title": "端侧基准要分清预填充、生成和实际设备",
      "text": "llama.cpp的Hexagon示例把两种阶段分开记录：4079 token输入的prompt eval约11.97秒，后续127次生成约10.41秒，对应340.90与12.20 token/s。前者主要是批处理输入，后者逐token解码；不能用340.90宣传聊天输出速度。例中32K是配置的上下文容量，实际输入约4K；24GB DDR与QRD参考设备也不能替换成普通手机。此次改动补齐算子覆盖与数据布局，而非声称所有模型都固定快多少。建议先确认自己设备DSP代际、可用内存、模型量化和权重许可，再固定输入长度/输出长度，记录冷启动、温运行、峰值内存和持续发热；遇到后端回退需单独报告。上述为研究建议，本日报未部署到手机或运行该模型。",
      "source": "https://github.com/ggml-org/llama.cpp/pull/34144"
    },
    "noise": "判断：把手机参考机的340.90 token/s预填充速度直接当生成速度，或把32K上下文配置当32K实测输入，是今天最该滤掉的噪音。另一条边界是仿真观测：Ant从零力通道变为测量值虽修复任务启动，却不能自动推出旧策略更稳或真实机器人效果更好。"
  },
  {
    "date": "2026-12-08",
    "label": "DEC 08",
    "pulse": "今天的主线是把资源与控制边界写清楚：视频流水线修复跨设备输入和锁页内存复用，机器人遥操作补上限速与失败回滚；ComfyUI的“多工作流”仍是单线程异步调度，不等于GPU并行生成。",
    "metrics": [
      {
        "value": "9",
        "label": "今日条目"
      },
      {
        "value": "4",
        "label": "本地可部署"
      },
      {
        "value": "2",
        "label": "具身进展"
      },
      {
        "value": "1",
        "label": "FPGA / EDA"
      }
    ],
    "items": [
      {
        "category": "图像生成 / 工作流调度",
        "level": "DEC 08 · 主分支合入",
        "title": "ComfyUI｜多个工作流可在异步节点等待时交错推进",
        "summary": "北京时间14:33合入#17488。基于既有异步节点yield窗口执行其他工作流，主要面向等待较久的在线Partner节点；执行仍为单线程，不会把原本不支持并发的同步节点强行并发。",
        "why": "适合混用远程生成与本地处理的工作流作者。GPU与多GPU支持仍列为未来工作，不能据此预计本地显卡吞吐翻倍。GPL-3.0代码，采用须更新主分支并核对自定义节点的async行为；远程节点可能需账号、联网与费用，不属于完整离线方案。作者列出H3、Qwen Image、SDXL等回归通过，未提供性能对照或跨平台可靠性统计。",
        "source": "https://github.com/Comfy-Org/ComfyUI/pull/17488",
        "meta": [
          "今日14:33合入",
          "单线程 / async等待窗口",
          "非多GPU功能"
        ]
      },
      {
        "category": "视频生成 / 主存卸载",
        "level": "DEC 07 · 非今日发布",
        "title": "Diffusers｜流式group offload复用锁页缓冲",
        "summary": "12月7日18:58合入#15396。在use_stream=True与low_cpu_mem_usage=True路径，每个stream复用按最大group大小分配的pinned staging buffer，减少每个去噪步重新锁页；offload时恢复原始CPU存储。此前没有这种复用，不是昨天H3的token分块方案。",
        "why": "适合主存和GPU间频繁搬运视频模型权重的人。作者LTX-2.5 BF16、512×320、49帧、8步、AMD W7800两次温运行均值55.62→49.82秒，RssAnon10.56→9.18GiB；性能测量为较早双缓冲版本，最终为单缓冲，不能当最终版独立基准。连续普通CPU张量走新路径，TorchAO包装或非连续张量保留旧路径；默认设置不变。Apache-2.0库，需主分支/PyTorch兼容栈，最低RAM/VRAM未给，我未实测。",
        "source": "https://github.com/huggingface/diffusers/pull/15396",
        "meta": [
          "指定AMD硬件 / BF16",
          "最终单缓冲 / 基准有版本差异",
          "非整个进程RSS"
        ]
      },
      {
        "category": "视频生成 / 跨设备推理",
        "level": "DEC 08 · 主分支合入",
        "title": "Diffusers｜LTX-2组件各自接收正确设备上的输入",
        "summary": "北京时间00:09合入#15420：7类LTX-2流水线按组件执行设备移动输入，再将输出送回流水线设备，修复仅denoiser在加速器、文本编码器或VAE留CPU时的设备不匹配。覆盖T2V、I2V及多种条件/细化路径。",
        "why": "适合想让文本编码器、音视频VAE留在CPU上的本地视频用户。Apache-2.0库；模型权重授权另查，拆设备不代表低显存或更快。作者在AWS Trainium/Neuron上6/7通过，DFR temporal refine在全加速器基线也失败，拆分路径未在该后端验证；未运行CUDA测试。示例虽然使用cuda，不能把示例当CUDA实测。部署需主分支与对应后端；消费显卡先用小样本验证。",
        "source": "https://github.com/huggingface/diffusers/pull/15420",
        "meta": [
          "今日00:09合入",
          "CPU / 加速器分拆",
          "未有CUDA实测证据"
        ]
      },
      {
        "category": "具身智能 / 手柄底盘遥操作",
        "level": "DEC 08 · 主分支合入",
        "title": "LeRobot｜手柄可组合leader机械臂控制移动底盘",
        "summary": "北京时间01:01合入#5584。GamepadTeleop接入teleoperate、record、rollout，经processor映射到有界底盘速度，可与leader机械臂组合；默认上限0.3m/s和40deg/s，斜向输入也不突破平移速度限制，非有限输入输出零速度。",
        "why": "适合已有LeKiwi或兼容移动底盘的采集者。作者此前实体测试为LeKiwi经Wi-Fi、SO101 leader、8BitDo Ultimate 2C Wireless，30Hz且限速0.05m/s、10deg/s；不是默认速度验证。33项手柄测试和组合栈267项检查为作者报告，Xbox/DualSense未实体测试。需gamepad/lekiwi依赖、底盘与手柄；相机、额外传感器、整套硬件成本未给。没有新增模型权重/数据集；代码可复现，不等于跨平台即插即用，macOS蓝牙IOKit修正需显式启用。",
        "source": "https://github.com/huggingface/lerobot/pull/5584",
        "meta": [
          "实体测试平台已注明",
          "限速 / 连接失败 / 回滚",
          "硬件成本与授权依仓库核对"
        ]
      },
      {
        "category": "具身智能 / 视频训练损失",
        "level": "DEC 08 · 主分支合入",
        "title": "LeRobot FastWAM｜补齐episode末尾视频padding mask",
        "summary": "北京时间20:57合入#5632。delta-timestamp会在episode尾部重复末帧并提供*_is_pad标记，FastWAM原来拼接相机视频却未传这些标记，重复帧也会计入video loss。现在传入[B,T]的image_is_pad，复用核心已有的掩码逻辑。",
        "why": "适合训练FastWAM且采样窗口跨越episode末尾的人。作者CPU聚焦检查29通过、4跳过；全VAE慢测试未运行，不能推断实体成功率提高。无推理、处理器或checkpoint变化，窗口不触尾的训练不受影响。未新增机器人平台、传感器、权重或数据集；采用门槛是主分支代码和现有训练环境，GPU内存随模型配置变化。相较昨天接触传感仿真修复，这是另一条数据损失正确性链路。",
        "source": "https://github.com/huggingface/lerobot/pull/5632",
        "meta": [
          "今日20:57合入",
          "训练修复 / 非推理提速",
          "无实体新结果"
        ]
      },
      {
        "category": "FPGA / Verilator 编译优化",
        "level": "DEC 08 · 主分支合入",
        "title": "Verilator｜类构造、析构和clone移出头文件",
        "summary": "北京时间21:40合入#9478。生成C++将类构造/析构与clone()改为out-of-line，减少各翻译单元反复实例化成员模板。与昨天typed interface转发修复不同，本次关注大型验证环境的C++编译成本。",
        "why": "作者RISCV-DV冷构建、空ccache、三次中位数：output-groups16/-j16墙钟97.28→90.53秒；groups0为132.20→106.40秒。二进制反增约0.7–0.8%，不能称全面缩小。两组都打了PR正文列出的RISCV-DV兼容补丁，复现必须保留该条件；CPU型号未给。适合用SystemVerilog class的大型验证工程，需源码构建与C++工具链，许可依仓库文本核对；无器件支持、资源或Fmax新数据，也不是仿真运行速度对照。",
        "source": "https://github.com/verilator/verilator/pull/9478",
        "meta": [
          "今日21:40合入",
          "RISCV-DV / -j16 / 冷构建",
          "对照均含额外兼容补丁"
        ]
      },
      {
        "category": "浏览器游戏 / 反转滑块逻辑",
        "level": "趣味发现 / 非今日发布",
        "title": "Daruma Slide｜清走一个，紫色达摩全都转身",
        "summary": "点达摩按箭头滑出棋盘；每清走一个，紫色达摩转180°，还有倒计时锁与石块改变路线。48关，带提示、撤销与三星目标，推荐先玩5–10分钟。12月7日发布。",
        "why": "作者声明无需注册下载，网页鼠标点击或触屏即可，进度和声音设置保存在浏览器。页面有免费运行入口；加载需联网，离线未确认。清站点数据前留意进度。代码/部分图像有AI辅助，游戏源码与许可证未确认。未实际试玩，不把作者自测当本次验证。",
        "source": "https://honobonolab.itch.io/daruma-slide",
        "sourceLabel": "作者页面",
        "playUrl": "https://honobonolab.itch.io/daruma-slide",
        "playLabel": "在线玩",
        "meta": [
          "5–10分钟",
          "桌面 / 手机触屏",
          "未实际试玩"
        ]
      },
      {
        "category": "浏览器游戏 / 铁路贪吃蛇",
        "level": "趣味发现 / 非今日发布",
        "title": "Toy Train｜边转铁轨边给小火车接车厢",
        "summary": "木头火车自动前进，你抢先旋转铁轨，引导它穿过限时彩圈接车厢，目标先从20节开始；车身越长越怕撞自己。列车下面的轨道不能转，右侧转轮还能调速度。12月7日发布，建议5–10分钟。",
        "why": "Unity HTML5官方页有Run game入口，未列强制购买。鼠标点轨道、拖转轮，推荐电脑；触屏与手机性能未确认。需联网加载，账号、离线和存档支持未确认，源码及许可证未确认。作者标注未用生成式AI，玩法本身就足够吸引人，不额外附会技术价值。未实际试玩。",
        "source": "https://woodybookmaker.itch.io/toy-train",
        "sourceLabel": "作者页面",
        "playUrl": "https://woodybookmaker.itch.io/toy-train",
        "playLabel": "在线玩",
        "meta": [
          "5–10分钟",
          "桌面 / 鼠标",
          "未实际试玩"
        ]
      },
      {
        "category": "浏览器游戏 / 幽灵平台解谜",
        "level": "趣味发现 · 今日页面更新",
        "title": "Thanks, Ghost!｜三条命，把前一次失败当台阶",
        "summary": "每次死亡留下一只可踩的幽灵，用有限的三条命铺路到传送门。12月7日发布；12月8日17:47北京时间更新页现标v1.1.0、30关，搜索旧摘要是15关/v1.0.0；以当前作者页为准，未找到逐项变更日志。建议先试10分钟。",
        "why": "Unity HTML5作者页有运行入口，未列强制购买；电脑A/D或方向键移动，W/空格跳，手机有横屏按钮，印尼语。加载需联网，账号、离线与存档未确认；源码及许可证未确认。代码/声音披露AI辅助。未实际试玩，关卡数为作者声明，未验证30关全部可完成。",
        "source": "https://kumastudio.itch.io/thanks-ghost",
        "sourceLabel": "作者页面",
        "playUrl": "https://kumastudio.itch.io/thanks-ghost",
        "playLabel": "在线玩",
        "meta": [
          "约10分钟",
          "桌面 / 手机横屏",
          "未实际试玩"
        ]
      }
    ],
    "deepDive": {
      "title": "锁页主存复用：视频offload的成本不止显存",
      "text": "Diffusers #15396针对的是每组权重每次onload都pin_memory的累积成本。锁页缓冲让CPU到加速器传输更可控，但反复分配和锁页会拖慢去噪循环。新方案每stream保留一个最大group尺寸的中转区，混合dtype偏移按16字节对齐；复用前同步传输stream，确保不覆盖尚在传输的数据。low_cpu_mem_usage路径还恢复原CPU权重存储，避免把原来的mmap权重变成新的匿名内存副本。局限：包装张量和非连续张量仍走旧路径；最大group仍需主存，stream同步也限制重叠。作者55.62→49.82秒的对照来自较早双缓冲修订，最终单缓冲不能直接沿用为实测成绩。建议固定模型、dtype、帧数和分辨率，对照温运行总时延、RssAnon/总RSS、锁页内存及峰值显存，确认输出；本日报未运行模型。",
      "source": "https://github.com/huggingface/diffusers/pull/15396"
    },
    "noise": "判断：今天最容易被高估的是“多工作流=多GPU并行”。ComfyUI合入的是单线程中利用异步节点等待窗口推进其他工作，主要受益于在线任务。没有支持同步GPU节点并发、显存隔离和同硬件吞吐测量，就不应把它宣传成本地生成速度翻倍。"
  },
  {
    "date": "2026-12-07",
    "label": "DEC 07",
    "pulse": "今天值得动手的是边界条件修复：H3用保留完整K/V的token分块应对显存不足，SAM视频跟踪减少重复运行的显存增长，本地多模态服务补上模板兼容性。新内容以主分支提交为主，不等同于稳定版已发布。",
    "metrics": [
      {
        "value": "9",
        "label": "今日条目"
      },
      {
        "value": "5",
        "label": "本地可部署"
      },
      {
        "value": "1",
        "label": "具身进展"
      },
      {
        "value": "1",
        "label": "FPGA / EDA"
      }
    ],
    "items": [
      {
        "category": "视频生成 / 显存分块",
        "level": "DEC 07 · 主分支合入",
        "title": "stable-diffusion.cpp｜H3遇到显存不足，按token逐级缩小分块",
        "summary": "12月7日00:46北京时间合入#2541：对MiniMax H3的注意力投影和FFN分块，查询块仍可见完整K/V序列；设备预算不足时重试更小块，并复用分段调度元数据。相较12月5日的Comfy缓存方案，这是C++后端的工作区内存路径，不能混用其性能数字。",
        "why": "适合本地视频推理和C++集成开发者。MIT代码，需含该提交的构建；CUDA工作区是改动重点，其他后端须核对实际块形状支持。官方未给本项最低显存、吞吐或画质对照，我未实测。补充非今日发布：12月6日#2538增加--max-ram（GiB，0不设显式上限），约束托管权重主存，不能当整个进程的RAM硬上限。模型权重授权单独核对。",
        "source": "https://github.com/leejet/stable-diffusion.cpp/pull/2541",
        "playUrl": "https://github.com/leejet/stable-diffusion.cpp/pull/2538",
        "playLabel": "主存预算参数",
        "meta": [
          "今日00:46合入",
          "MIT / 主分支",
          "显存门槛未量化",
          "未本机运行"
        ]
      },
      {
        "category": "视频分割 / CUDA 显存管理",
        "level": "DEC 06 · 非今日发布",
        "title": "ComfyUI｜SAM 3.1复用预取stream，修复重复跟踪显存增长",
        "summary": "12月6日13:48合入#18130。SAM每次运行新建CUDA stream可能留下cuBLAS工作区，改为复用设备stream；无可用stream时顺序执行。作者Linux RTX4090、PyTorch2.9.1+cu128、121帧五次运行对照中，共享stream方案显存分配从137.69增至138.18MiB后持平，原版增至174.68MiB。",
        "why": "适合持续做视频分割、反复调检测阈值的人。605张mask对照一致，但测量来自此前共享stream变体；当前提交直接使用同一getter和调度。温运行中位数20.29→20.91秒，不能称为加速。这里只是跟踪器测量值，并非完整模型显存需求；Windows系统RAM和下游LTX OOM不在验证范围。GPL-3.0代码，更新到该提交再用自有工作流验证。",
        "source": "https://github.com/Comfy-Org/ComfyUI/pull/18130",
        "meta": [
          "Linux / RTX 4090",
          "显存稳定性 / 非速度突破",
          "主分支 / 未本机复测"
        ]
      },
      {
        "category": "FPGA / SystemVerilog 接口仿真",
        "level": "DEC 07 · 主分支合入",
        "title": "Verilator｜typed interface转发到generic interface的连接修复",
        "summary": "12月7日04:46北京时间提交9cc4d2c：区分接口端口与真实实例，在参数专门化阶段解析typed/generic接口转发。新增带modport的数据传递、参数不同实例等回归用例，同时保留typed端口数组不支持转发时的错误诊断。",
        "why": "适合用SystemVerilog interface封装总线或验证环境的人。证据是主分支实际diff；#9363是关联问题，未把它当作PR正文。无器件支持变更、综合资源或时序数据，属于仿真兼容性，不是FPGA性能提升。采用门槛是源码构建与重跑自己的接口用例；C++工具链和平台要求依官方构建文档，许可证须查仓库许可文本（API未识别）。",
        "source": "https://github.com/verilator/verilator/commit/9cc4d2c195ce26dbb23060875766aa371846ea10",
        "meta": [
          "今日04:46提交",
          "接口转发 / 回归用例",
          "无资源或Fmax结论"
        ]
      },
      {
        "category": "具身智能 / 接触传感仿真",
        "level": "DEC 06 · 非今日发布",
        "title": "Isaac Lab｜接触过滤器改为明确解析刚体路径",
        "summary": "12月6日04:09北京时间合入#8642。多层级刚体过滤可能初始化失败或返回零接触力，现在统一解析传感器与过滤对象，克隆场景复用路径展开。破坏性变化：未匹配或非物理过滤目标会初始化失败，每个刚体对应独立力矩阵列。",
        "why": "适合用接触奖励训练机器人策略的人。改用Python正则与{ENV_REGEX_NS}，不要继续用原生env_* glob；/World/Robot不会自动选中后代。作者报告OVPhysX37项、克隆/USD21项检查，以及Isaac Sim6.2原生CPU/GPU临时复现。4096环境×30刚体初始化3.37→0.93秒，另加约0.31秒共享解析；步进速度未变化。仅仿真，没有实体机器人、相机或新权重/数据开放；安装和GPU门槛依所用后端，授权须查各组件。",
        "source": "https://github.com/isaac-sim/IsaacLab/pull/8642",
        "meta": [
          "仿真 / 非实体结果",
          "过滤配置有兼容变化",
          "CPU/GPU检查为作者报告"
        ]
      },
      {
        "category": "本地多模态推理 / 模板兼容",
        "level": "DEC 07 · 主分支合入",
        "title": "llama.cpp｜模板replace/join后仍能识别媒体标记",
        "summary": "12月7日06:41北京时间合入#33933。Jinja模板的replace、join等操作可能丢失内部媒体分段属性，但标记文本仍存在；服务端改从完整提示文本寻找本次请求的媒体标记，随后校验文件数量，并新增视觉API回归用例。",
        "why": "适合自定义本地视觉聊天模板、把图片接入llama-server的人。MIT代码，需更新到该提交；这是输入处理正确性修复，没有速度或显存收益声明。Windows/Linux/macOS具体可用性取决于已有构建和后端；RAM、VRAM与量化门槛仍由视觉模型及投影器决定，不能因模板修复假定任意手机可运行。升级后用同一模板、同一图片确认服务返回和模型实际识图。",
        "source": "https://github.com/ggml-org/llama.cpp/pull/33933",
        "meta": [
          "今日06:41合入",
          "MIT / llama-server",
          "模板与图片回归"
        ]
      },
      {
        "category": "数据库内核 / 预编译语句",
        "level": "DEC 07 · 主分支合入",
        "title": "DuckDB｜单文件读取不再缓存过期schema",
        "summary": "12月7日北京时间合入#29838：read_single_csv_file、read_single_json_file、read_single_parquet_file在绑定时读取schema，此前预编译语句可能在文件改写后继续使用旧schema；改为不支持跨执行statement cache，避免错误列名或JSON转换错误。",
        "why": "适合嵌入DuckDB、循环改写本地数据文件的人，也是值得读的缓存失效案例。常用read_csv/read_json/read_parquet多文件读取器此前已正确，影响范围须据实际函数判断。MIT，CPU可运行，无GPU或量化要求；当前证据为主分支，稳定包是否包含需按版本核对。用PREPARE后改文件列名再EXECUTE的最小案例复现，不能据此推断所有查询都存在问题。",
        "source": "https://github.com/duckdb/duckdb/pull/29838",
        "meta": [
          "单文件reader / schema缓存",
          "MIT / CPU",
          "正式版覆盖需确认"
        ]
      },
      {
        "category": "浏览器游戏 / 激光推箱解谜",
        "level": "趣味发现 / 非今日发布",
        "title": "Beam me not!｜绕过自己装的激光防盗机关",
        "summary": "推箱、调整激光路线，再想办法回到自己的房子。普通解法之外，可挑战让激光经过所有方块。建议花10–15分钟；12月3日发布，作者页12月6日更新，未见完整更新日志，不把更新时间当新玩法证据。",
        "why": "作者页有HTML5入口与支持捐赠按钮；键盘WASD/方向键移动，Z撤销，R重来。推荐桌面浏览器，手机操作未确认。网页需联网加载，账号要求、离线与存档机制未确认；源码及游戏许可证未公开确认，PuzzleScript引擎不代表游戏本体开源。未实际试玩。",
        "source": "https://pap4qlxxlevb.itch.io/beam-me-not",
        "sourceLabel": "作者页面",
        "playUrl": "https://pap4qlxxlevb.itch.io/beam-me-not",
        "playLabel": "在线玩",
        "meta": [
          "约10–15分钟",
          "键盘 / HTML5",
          "未实际试玩"
        ]
      },
      {
        "category": "浏览器游戏 / 日历互动小关卡",
        "level": "趣味发现 / 非今日发布",
        "title": "Advent Calendar 2026｜每天拆一格手绘小游戏",
        "summary": "作者设计24格小游戏和插画，按日期开放，适合每天花3–5分钟拆一格。12月2日发布，12月6日北京时间更新；法语界面，作者称不读文字也能玩。",
        "why": "HTML5作者页入口，鼠标左键互动，免费体验入口并可捐赠。桌面优先，手机触屏兼容、离线、账号和存档未确认。作者披露部分代码使用AI，图像手绘；未确认开放游戏源码，音乐CC BY4.0授权不代表整个游戏同授权。日期解锁规则依作者实现，不保证今天所有格子都开放。未实际试玩。",
        "source": "https://foliedujour.itch.io/advent-calendar",
        "sourceLabel": "作者页面",
        "playUrl": "https://foliedujour.itch.io/advent-calendar",
        "playLabel": "打开日历",
        "meta": [
          "每天约3–5分钟",
          "鼠标 / 法语",
          "未实际试玩"
        ]
      },
      {
        "category": "浏览器游戏 / 物理三消",
        "level": "趣味发现 / 非今日发布",
        "title": "Christmas Heap｜把圣诞玩具堆成一场消除谜题",
        "summary": "喜欢三消但又想看小物件挤成一堆，可以试试这个圣诞主题HTML5小谜题。作者标签为Match-3和Physics；12月2日发布，不是当天新作。建议先体验5–10分钟。",
        "why": "作者页有Run game与可选支持入口，未列强制购买；桌面/手机具体输入、账号、离线和存档支持未确认。联网加载，不宣称已验证可玩。作者披露代码、图像、声音有AI辅助，游戏源码与许可证未确认。清除浏览器站点数据可能影响本地进度，若有存档先留意导出选项。未实际试玩。",
        "source": "https://ifood.itch.io/christmas-heap",
        "sourceLabel": "作者页面",
        "playUrl": "https://ifood.itch.io/christmas-heap",
        "playLabel": "查看在线入口",
        "meta": [
          "约5–10分钟",
          "HTML5 / 输入需现场确认",
          "未实际试玩"
        ]
      }
    ],
    "deepDive": {
      "title": "H3的token分块：减少中间峰值，不能把完整注意力当局部注意力",
      "text": "核心方法是把查询侧投影、FFN等计算拆成较小token块，保留完整K/V供每个查询块访问。它与缩短上下文、稀疏注意力或跨步缓存不同：主要改变计算调度和中间张量峰值，不凭此宣称降低权重精度或减少完整序列依赖。新提交在设备预算不够时尝试更小块，并区分主存分配失败，避免无效重试；后端仍须支持实际tile形状。局限是完整K/V、模型权重和主存开销仍存在，官方没有本次VRAM下限或速度曲线。建议固定提交、模型、量化、帧数、分辨率与seed，对照峰值VRAM/RAM、总耗时和输出差异；先用短片确认路径，再扩尺寸。--max-ram只管托管权重缓冲，不能替代系统内存监测。上述建议为研究判断，本日报未运行模型。",
      "source": "https://github.com/leejet/stable-diffusion.cpp/pull/2541"
    },
    "noise": "判断：把“更低显存”直接解读为“任意消费显卡都能流畅生成视频”仍是噪音。分块可能降低工作区峰值，但完整K/V、权重、主存、传输和总时延仍有成本；没有同模型、同输出规格、同硬件的对照，不应把修复包装成速度突破。"
  },
  {
    "date": "2026-12-05",
    "label": "DEC 05",
    "pulse": "视觉推理开始给出更完整的优化条件：INT8注意力有整条流水线计时，16GB显卡的H3方案公开了缓存命中和权重配置。VHDL侧则补上了GHDL到Yosys的转义兼容修复。",
    "metrics": [
      {
        "value": "9",
        "label": "今日条目"
      },
      {
        "value": "6",
        "label": "本地可部署"
      },
      {
        "value": "1",
        "label": "具身进展"
      },
      {
        "value": "1",
        "label": "FPGA / EDA"
      }
    ],
    "items": [
      {
        "category": "视频生成 / 分段驻留与残差缓存",
        "level": "DEC 04 REPO · 非今日发布",
        "title": "NoiraDEVILNodes 给出 16 GB 显卡的 H3 完整出片记录",
        "summary": "ComfyUI 自定义节点保留原始 66.28 GB BF16 扩散权重，使用主存分段驻留、残差缓存和稀疏注意力。公开仓库创建于 12 月 4 日。",
        "why": "Windows、RTX 4070 Ti SUPER 16 GB、32 GB RAM 的作者测试生成 1344×768、124 帧立体声音视频，多个样例从渲染到导出约 8分55秒至10分04秒。50 区间中含 18 次完整前向、32 次缓存命中。文本编码器另用 INT8 ConvRot。代码 GPL-3.0，权重另看许可。属于固定依赖栈的候选版，通用化公开模板尚未独立 GPU 出图验证，角色参考图也未公开。",
        "source": "https://github.com/NoiraDEVIL/NoiraDEVILNodes",
        "meta": [
          "Windows / 16 GB VRAM / 32 GB RAM",
          "BF16 扩散权重 + 缓存",
          "固定 ComfyUI 依赖栈"
        ]
      },
      {
        "category": "图像生成 / INT8 Attention",
        "level": "DEC 04 MAIN · 非今日发布",
        "title": "Diffusers 新增 Comfy Kitchen INT8 注意力后端",
        "summary": "继 INT8 ConvRot 检查点加载后，新增 comfy_kitchen_int8，可显式选择注意力内核。支持 mask、GQA、交叉注意力和不超过 256 的 head dimension。",
        "why": "适合已有 CUDA Diffusers 脚本的用户。需含补丁的构建、comfy-kitchen 0.2.41+。作者 Z-Image-Turbo 2048² 八步完整流水线从 16.74 到15.30秒，峰值同为23.03 GiB。H3 的704²、124帧、50步从326到280秒，峰值35.2 GiB。说明未列测试显卡。仅推理，causal/dropout 不支持，权重中的后端标记尚不会自动读取。",
        "source": "https://github.com/huggingface/diffusers/pull/15448",
        "meta": [
          "12 月 4 日 20:26 合入",
          "手动 set_attention_backend",
          "指定负载约 8.6% / 14.1% 提速"
        ]
      },
      {
        "category": "图像生成 / 磁盘 offload 正确性",
        "level": "DEC 04 MAIN · 非今日发布",
        "title": "Diffusers 保留卸载到磁盘时仍会直接读取的 buffer",
        "summary": "旧磁盘卸载把所有 tensor 换成未初始化占位。一些 VAE 的运行统计量直接被读取，没有经过模块 forward 触发加载，可能让 FLUX.2 出全黑图。现在保留 buffer 的主存副本。",
        "why": "适合主存和显存都紧张、启用 disk offload 的视觉推理。昨天修的是 H3 顶层钩子，本次修复 buffer 生命周期。AMD R9700 上新增四个磁盘用例从失败变通过，FLUX.2 Klein 示例与无卸载结果一致。需 Diffusers 主干，Apache-2.0。主存仍存 buffer，SD3.5 Large 的位置 buffer 示例约171 MiB，采用时需把它计入 RAM 预算。",
        "source": "https://github.com/huggingface/diffusers/pull/15333",
        "meta": [
          "12 月 4 日 21:29 合入",
          "disk offload / VAE buffer",
          "正确性修复"
        ]
      },
      {
        "category": "FPGA / VHDL 转 Verilog",
        "level": "DEC 04 MAIN · 非今日发布",
        "title": "GHDL 正确转义扩展标识符和属性字符串",
        "summary": "--out=verilog 现在为转义标识符补终止空格，并转义字符串中的引号和反斜杠。带 Intel SYNCHRONIZER_IDENTIFICATION 等属性的 VHDL 导出也能保持字符串语法正确。",
        "why": "适合把 VHDL 综合网表交给 Yosys 的人。作者用本树 mcode、GNAT13.3 跑过新增用例和669项 synth 测试，两类输出都能被 Yosys 读取。采用需含提交的 GHDL 构建及既有下游工具链。此更新处理通用语言输出，未新增器件支持，也未给出时序、资源或实板对照。",
        "source": "https://github.com/ghdl/ghdl/commit/6e49170ae",
        "meta": [
          "12 月 4 日 14:18 提交",
          "VHDL extended identifier",
          "GHDL → Verilog → Yosys"
        ]
      },
      {
        "category": "机器人仿真 / 渲染与物理后端",
        "level": "DEC 05 MAIN",
        "title": "Isaac Lab 默认切换到 OvPhysX 与 OVRTX",
        "summary": "省略物理后端配置时使用 OvPhysX，相机省略 renderer_cfg 时使用 OVRTX，rtx preset 也指向 OVRTX，旧 Isaac RTX 相机渲染器被移除。",
        "why": "适合维护带 RGB/深度相机任务的训练者。昨天是 lidar 帧时序，这次是启动配置兼容变化。仍需 Kit 的直播、XR 等运行方式要求相机走 Newton Warp，部分旧相机选项将报错。作者有22项兼容性和4项配置测试，本地原生 GPU 渲染因可选运行库版本过旧未复验。升级需锁定新运行时并核对旧任务配置，未发布新机器人、权重或实机结果。",
        "source": "https://github.com/isaac-sim/IsaacLab/commit/95c3aab53",
        "meta": [
          "12 月 5 日 13:01 合入",
          "后端默认值变更",
          "配置测试 / GPU 验证有限"
        ],
        "playUrl": "https://github.com/isaac-sim/IsaacLab/pull/9428",
        "playLabel": "迁移范围与验证"
      },
      {
        "category": "自托管相册 / 向量索引",
        "level": "DEC 04 MAIN · 非今日发布",
        "title": "Immich 减少智能搜索索引的重复向量存储",
        "summary": "为 vchord1.5 升级准备的索引优化使用半精度向量、按任务选择残差量化，并从表数据读取重排向量，索引只保留代码。",
        "why": "适合照片和人脸库较大的自托管用户。作者 PG18、10用户、48.7万资源、26.9万人脸、768维 SigLIP2、Docker内存限额1300m 的对照中，所列索引与相关表总大小从5389.0降至1185.7 MiB，文字搜索227.6→71.1ms。数据规模与数据库配置限定了结果。采用含补丁的版本需执行对应迁移和重建，先核对服务端与扩展版本。",
        "source": "https://github.com/immich-app/immich/pull/33836",
        "meta": [
          "12 月 4 日 19:17 合入",
          "PostgreSQL 18 / vchord",
          "指定图库对照"
        ]
      },
      {
        "category": "浏览器游戏 / 机关物理沙盒",
        "level": "DEC 04 · 趣味发现 / 非今日发布",
        "title": "La Bidulerie｜造一台会敲铃的胡闹机器",
        "summary": "用斜坡、弹簧、滑轮、传送带、火箭搭机关，把弹珠送进篮子，或让气球破掉。24道谜题外还有全零件自由工坊，建议先折腾15–20分钟。",
        "why": "免费网页入口，也有约7.3 MB的 Windows 下载。英语或法语，鼠标、键盘或触屏，作者称会保存各关进度和未完工的机器。网页需联网加载，下载版离线、账号要求和源码授权未确认。浏览器清理站点数据前留意存档。",
        "source": "https://markusitchio.itch.io/la-bidulerie",
        "meta": [
          "约15–20分钟",
          "物理零件 / 自由工坊",
          "网页 / Windows",
          "未实际试玩"
        ],
        "sourceLabel": "作者页面",
        "playUrl": "https://markusitchio.itch.io/la-bidulerie",
        "playLabel": "在线玩或查看下载"
      },
      {
        "category": "浏览器游戏 / 音乐方块",
        "level": "DEC 04 · 趣味发现 / 非今日发布",
        "title": "LOOPSTACK｜消掉的方块变成你的循环乐句",
        "summary": "四种颜色代表鼓、贝斯、吉他和弦乐。连四块消除后，横向位置变节拍、堆叠高度变音高，整局越玩越像在编曲。过关后可听回放并导出MIDI。",
        "why": "免费网页，手机优先，键盘、触屏按钮或滑动操作，支持中文等五种语言。建议戴耳机玩5–10分钟。需联网加载，账号、离线、存档和源码授权未确认。MIDI可拿到本地音乐软件继续改。",
        "source": "https://hara-k.itch.io/loopstack",
        "meta": [
          "约5–10分钟",
          "中文 / 键盘或触屏",
          "MIDI导出",
          "未实际试玩"
        ],
        "sourceLabel": "作者页面",
        "playUrl": "https://hara-k.itch.io/loopstack",
        "playLabel": "在线玩或查看下载"
      },
      {
        "category": "浏览器游戏 / 数字牌组重排",
        "level": "DEC 04 · 趣味发现 / 非今日发布",
        "title": "Rummy Puzzle｜把整桌顺子拆开再拼好",
        "summary": "要把手牌全部放下，可以拆开已有组合，重新安排同色连续数字与同数字组合。网页版有30个设计关卡，也能与AI对手玩完整局。",
        "why": "免费网页入口，建议电脑点击操作，先体验10–15分钟。完整版Android另有官方商店入口，费用未确认。手机操作、账号、离线和源码授权未确认，网页需联网加载。",
        "source": "https://hyehwagames.itch.io/rummy-puzzle",
        "meta": [
          "约10–15分钟",
          "30关 / AI对手",
          "网页 / Android另行发行",
          "未实际试玩"
        ],
        "sourceLabel": "作者页面",
        "playUrl": "https://hyehwagames.itch.io/rummy-puzzle",
        "playLabel": "在线玩或查看下载"
      }
    ],
    "deepDive": {
      "title": "比较加速时，把权重精度、计算精度和缓存分开记",
      "text": "INT8权重、INT8注意力和残差缓存影响不同环节。Diffusers的新后端把量化用于注意力运算，示例需要显式选择后端，峰值显存保持原值。Noira的BF16扩散配置则在固定Euler区间中复用中间结果，文本编码器另用量化权重。对照时可先固定提示词、参考图、分辨率、帧数与种子，再分别记录权重格式、注意力内核、完整前向次数、缓存命中、CPU搬运和导出总耗时。画质应同时检查小字、细纹、连续运动和音画同步，不能只按权重位宽判断。",
      "source": "https://github.com/huggingface/diffusers/pull/15448"
    },
    "noise": "我的判断是，保留BF16权重和50个采样区间容易被理解成执行了50次相同的完整模型计算。缓存会改变实际前向次数与计算路径，公开样例可作为候选入口，效果与速度仍需在自己的素材上同配置对照。"
  },
  {
    "date": "2026-12-04",
    "label": "DEC 04",
    "pulse": "低显存视觉推理继续补齐权重搬运环节：H3 修复 offload 钩子，C++ 引擎预取下一段权重，ComfyUI 保护仍在执行的动态模型。FPGA 开发侧则有队列密集型仿真的编译优化。",
    "metrics": [
      {
        "value": "9",
        "label": "今日条目"
      },
      {
        "value": "6",
        "label": "本地可部署"
      },
      {
        "value": "1",
        "label": "具身进展"
      },
      {
        "value": "1",
        "label": "FPGA / EDA"
      }
    ],
    "items": [
      {
        "category": "图像生成 / CPU offload",
        "level": "DEC 03 MAIN · 非今日发布",
        "title": "Diffusers 修复 H3 文本编码器的 offload 钩子",
        "summary": "MiniMax H3、H3-Image 和 Pika-H3-Flex 改为调用 Qwen3-VL 顶层 forward，让分组卸载钩子生效，避免 token embedding 留在 CPU 导致设备不一致。",
        "why": "适合把大文本编码器分块搬到 GPU 的用户。作者在 32 GB Radeon AI PRO R9600D 上验证相同 hidden state，编码耗时为 2.36→2.44 秒。特定 H3-Image 分组设置下，2048×2048 出图约 31.7 秒、峰值 6.2 GiB。这是带 CPU 权重的卸载配置，主存仍要承载模型。采用需含补丁的 Diffusers，代码 Apache-2.0，模型许可另核对。",
        "source": "https://github.com/huggingface/diffusers/pull/15395",
        "meta": [
          "12 月 3 日 12:01 合入",
          "32 GB AMD 卡实测",
          "group offload / CPU 权重"
        ]
      },
      {
        "category": "图像生成 / 文件权重预取",
        "level": "DEC 04 MAIN",
        "title": "stable-diffusion.cpp 提前读下一段权重",
        "summary": "执行当前分段时，预先读取下一段文件权重。每批含读取器临时空间最多 256 MiB，并计入 RAM 权重预算；锁页内存和显存允许时提前上传。",
        "why": "适合模型需要从磁盘分段加载的电脑。此前接入媒体输入和 Nucleus 模型，本次改善的是供权重的路径。采用含补丁的主干构建，MIT，硬件门槛沿用模型与后端。上游未列出 SSD、显卡和总耗时对照，可先比较冷缓存与热缓存的分段等待和峰值 RAM。",
        "source": "https://github.com/leejet/stable-diffusion.cpp/pull/2505",
        "meta": [
          "12 月 4 日 01:08 合入",
          "每批 ≤256 MiB",
          "磁盘 / RAM / VRAM"
        ]
      },
      {
        "category": "图像工作流 / 动态模型驻留",
        "level": "DEC 04 MAIN",
        "title": "ComfyUI 在嵌套加载时保留仍在执行的模型",
        "summary": "动态加载 KV-cache 模型时，旧内存清理路径可能把还在执行的 Qwen 权重移回 CPU。修复把活动标记清理放到节点结束，并在动态加载时保护活动模型。",
        "why": "适合包含动态模型与缓存节点的复杂工作流。作者用 Linux/R9700、Qwen3.5-9B INT8 ConvRot 测了图捕获开关、MTP 和两种 smart-memory 模式，七组运行完成，对照文本一致。Windows GPU 尚待测试。需含该提交的构建，ComfyUI 为 GPL-3.0，未给出普遍适用的显存下限。",
        "source": "https://github.com/Comfy-Org/ComfyUI/commit/891844365",
        "meta": [
          "12 月 4 日 09:59 合入",
          "Linux / R9700",
          "动态模型 / 嵌套加载"
        ]
      },
      {
        "category": "具身智能 / 激光雷达仿真",
        "level": "DEC 04 MAIN",
        "title": "Isaac Lab 发布最新完成的 RTX lidar 扫描",
        "summary": "新增 frame_rate 配置，并将 instant_lidar 默认改为 false，让射线沿扫描时间展开。读回选择已完成扫描，尚无新完整帧时保留上一帧。",
        "why": "适合训练导航或传感器融合策略的仿真项目。昨天修正关节力初始化，本次涉及激光雷达时序。OVRTX 1.0+ 使用最新帧路径，旧版最多跳过一个未完成帧。补丁增加完整扫描有效性、更新周期与读回选择测试。需 Isaac Lab 对应主干、OVRTX 与 RTX 渲染环境。没有新机器人、权重、实机测量或通用性能数据。",
        "source": "https://github.com/isaac-sim/IsaacLab/commit/f933fcac4",
        "meta": [
          "12 月 4 日 08:48 合入",
          "frame_rate 与 update_period",
          "仅仿真 / 完整扫描"
        ]
      },
      {
        "category": "FPGA / Verilator 编译优化",
        "level": "DEC 04 MAIN",
        "title": "Verilator 减少队列类型重复实例化的编译开销",
        "summary": "VlQueue 把大部分实现移到只按元素类型参数化的基类，减少不同容量重复实例化，并引入实现放在 cpp 文件里的队列代码。",
        "why": "适合仿真中存在大量不同类型、容量队列的 SystemVerilog 项目。作者 clang 23 对照里，开源 RTL 案例编译墙钟几何平均约 1.05×，单个闭源重队列设计的预编译头阶段约 3.5×。需要含补丁的 Verilator 和匹配运行库重编译。更新作用在仿真 C++ 编译，未报告 FPGA 器件支持、综合时序或逻辑资源变化。",
        "source": "https://github.com/verilator/verilator/commit/10a6b0547",
        "meta": [
          "12 月 4 日 09:08 合入",
          "clang 23 / C++ 编译",
          "队列密集型 SV 项目"
        ],
        "playUrl": "https://github.com/verilator/verilator/pull/9361",
        "playLabel": "查看基准与实现"
      },
      {
        "category": "Python 工具链 / 软件源代理",
        "level": "DEC 03 MAIN · 非今日发布",
        "title": "uv 可用环境变量配置软件源代理",
        "summary": "CI 可以通过 UV_PROXY_INDEX 和命名配置指定上游代理，让包查询和下载走镜像，同时在 uv.lock 中保留上游 URL。启动时合并和验证配置。",
        "why": "适合在多台开发机和 CI 之间复用同一锁文件。功能仍属于 proxy-index preview，需要显式开启并采用含补丁的构建。环境声明优先于项目、用户和系统代理配置，同一上游取首项。支持命名上游的 artifact URL 前缀，镜像地址和认证信息需按现有部署配置。本次未提供下载加速基准。",
        "source": "https://github.com/astral-sh/uv/pull/23463",
        "meta": [
          "12 月 3 日 19:10 合入",
          "Preview / CI 环境变量",
          "uv.lock 保留上游 URL"
        ]
      },
      {
        "category": "浏览器游戏 / 齿轮传动解谜",
        "level": "DEC 03 UPDATE · 趣味发现 / 非今日发布",
        "title": "Gear & Fix｜把动力穿过齿轮和链条",
        "summary": "把发光动力源接到目标，齿轮啮合改变方向，叠放改变速度，还得避免卡死。四个短谜题一层套一层，全部解开才知道修的是什么。",
        "why": "免费 Unity 网页原型，电脑鼠标操作，英语或韩语。作者估计约 10–15 分钟。需联网加载，手机、离线、账号和源码授权未确认。右键拖动可把零件收回，R 重开当前关。作者披露 AI 辅助。",
        "source": "https://gamebirdgames.itch.io/gear-fix",
        "meta": [
          "约 10–15 分钟",
          "电脑 / 鼠标",
          "四关 / 免费",
          "未实际试玩"
        ],
        "sourceLabel": "作者页面",
        "playUrl": "https://gamebirdgames.itch.io/gear-fix",
        "playLabel": "在线玩或查看下载"
      },
      {
        "category": "浏览器游戏 / 箭头路径解谜",
        "level": "DEC 03 · 趣味发现 / 非今日发布",
        "title": "Twist & Swoop｜先拨开关，还是先放走箭头",
        "summary": "金色开关会改变箭头方向。找出能飞出棋盘的路线，再决定释放顺序。Demo 的 20 关能直接跳选，后段还有 190 支箭头和九个开关。",
        "why": "免费网页 Demo，支持鼠标、键盘、触控，英语或德语，建议 5–15 分钟。完整 Android 版另有官方商店入口，费用未确认。网页按浏览器允许情况保存进度，需联网加载，账号、离线和源码授权未确认。",
        "source": "https://maiksminds-interactive.itch.io/twist-and-swoop",
        "meta": [
          "约 5–15 分钟",
          "免费 20 关",
          "电脑 / 手机",
          "未实际试玩"
        ],
        "sourceLabel": "作者页面",
        "playUrl": "https://maiksminds-interactive.itch.io/twist-and-swoop",
        "playLabel": "在线玩或查看下载"
      },
      {
        "category": "浏览器游戏 / 颜色分类收集",
        "level": "DEC 02 · 趣味发现 / 非今日发布",
        "title": "CanDB｜每分好一组颜色，就收一颗糖",
        "summary": "选试管，把颜色倒到同色顶部或空管里，把每种颜色集中成一管。100 道谜题对应 100 种糖，边解边填满小糖果店。",
        "why": "电脑或手机网页免费玩，全部内容无需付款、无广告，可自愿赞助。英语和韩语，支持无限撤回及免费提示，建议先玩 5–10 分钟。进度只存在当前浏览器、不跨设备同步。需联网加载，离线、账号和源码授权未确认，作者披露 AI 辅助。",
        "source": "https://can-db.itch.io/honey-sort",
        "meta": [
          "约 5–10 分钟",
          "100 关 / 100 糖果",
          "浏览器本地存档",
          "未实际试玩"
        ],
        "sourceLabel": "作者页面",
        "playUrl": "https://can-db.itch.io/honey-sort",
        "playLabel": "在线玩或查看下载"
      }
    ],
    "deepDive": {
      "title": "测低显存推理时，同时记录 RAM、VRAM 和权重搬运",
      "text": "分组卸载把权重留在主存，需要时逐组搬进显存。H3 修复说明，即使模型内部块装上了钩子，顶层调用绕过钩子，词嵌入也可能留错设备。stable-diffusion.cpp 的预取进一步尝试把下一段文件读取与当前计算重叠，但主存、锁页内存和显存预算共同决定能提前准备多少。复现实验先固定模型文件、精度、分辨率和步数，分别记录模型载入、文本编码、采样、VAE 与完整出图时间。冷缓存和热缓存各测一轮，同时观察主存峰值、显存峰值和磁盘读取，才能判断瓶颈在哪一段。",
      "source": "https://github.com/huggingface/diffusers/pull/15395"
    },
    "noise": "我的判断是，单次出图显存峰值约 6 GiB 容易被当成普通 8 GB 卡即可顺畅使用的证据。H3 的这组数据来自 32 GB AMD 卡与指定分组卸载配置，主存承担大模型权重，跨平台的速度和稳定性仍需独立复验。"
  },
  {
    "date": "2026-12-03",
    "label": "DEC 03",
    "pulse": "本地推理的选择继续增加，Nucleus-Image 有了 C++ 接入，OpenVINO 也能预览图像输入。更值得注意的是验证范围：构建通过、局部加速和完整任务成功，分别需要自己的证据。",
    "metrics": [
      {
        "value": "9",
        "label": "今日条目"
      },
      {
        "value": "6",
        "label": "本地可部署"
      },
      {
        "value": "2",
        "label": "具身进展"
      },
      {
        "value": "0",
        "label": "FPGA / EDA"
      }
    ],
    "items": [
      {
        "category": "图像生成 / 稀疏 MoE 推理",
        "level": "DEC 03 MAIN",
        "title": "stable-diffusion.cpp 接入 Nucleus-Image 文生图",
        "summary": "新增 17B 总参数、约 2B 激活的稀疏专家 DiT，配合 Qwen3-VL-8B 文本编码器和 Qwen-Image VAE。当前指南支持文生图。",
        "why": "适合已有 C++ 图像推理环境的人。Q5_1 DiT 文件约 12.7 GB，Q8_0 约 18 GB，另需编码器和 VAE，显存不足可 offload。作者在 Windows 11、Vulkan、Radeon Pro VII 16 GB、32 GB RAM 上验证合入版本的编译与脚本检查，带权重出图是 rebase 前的 512×512 测试。引擎 MIT，权重许可需分别核对，当前版本完整出图尚待复验。",
        "source": "https://github.com/leejet/stable-diffusion.cpp/pull/2315",
        "meta": [
          "12 月 3 日 00:11 合入",
          "Q5_1 / Q8_0 / CPU offload",
          "新版本构建与语法验证"
        ],
        "playUrl": "https://github.com/leejet/stable-diffusion.cpp/blob/master/docs/models/nucleus_image.md",
        "playLabel": "模型与组件指南"
      },
      {
        "category": "本地多模态推理 / OpenVINO",
        "level": "DEC 02 MAIN · 非今日发布",
        "title": "llama.cpp 的 OpenVINO 后端加入图像输入预览",
        "summary": "后端更新到 OpenVINO 2026.5，增加 Qwen3.5、Gemma 4 的 CPU/GPU 图像输入预览，以及 NPU MoE 路径。",
        "why": "适合希望利用 Intel CPU、集显或 NPU 的开发者。昨天报道的是 Hexagon 量化查表，本次是另一后端的多模态接入。上游 CI 使用 Panther Lake、Ubuntu 26.04 和新版驱动，GPU 默认释放宿主权重缓存，可从模型文件恢复。需含补丁的构建、OpenVINO 和匹配的 GGUF/投影组件。图像预览明确列在 CPU/GPU，NPU 能力应按模型核对。内存下限和端到端基准未列出。",
        "source": "https://github.com/ggml-org/llama.cpp/pull/33505",
        "meta": [
          "12 月 2 日 23:54 合入",
          "OpenVINO 2026.5 / Intel",
          "图像输入 Preview"
        ]
      },
      {
        "category": "具身智能 / 奖励模型可视化",
        "level": "DEC 02 MAIN · 非今日发布",
        "title": "LeRobot 把奖励分数叠在回合视频旁",
        "summary": "create_score_videos.py 可把 lerobot-score 结果叠到视频，dataset-viz 的 --scores 则在 Rerun 或 Foxglove 绘出曲线。支持 AV1，并按信号自己的单位和范围显示。",
        "why": "适合排查奖励模型在任务中途误判的训练者。昨天关注新动作性能基准，本次关注数据标注与奖励诊断。作者在 RTX 5090 和 Mac MPS 上测试 RoboMeter、TOPReward、RynnValue 与 SARM。已有分数可直接可视化，新打分的显存取决于奖励模型。旧脚本和部分参数更名，需更新调用。没有新增机器人实机成功率或控制策略权重。",
        "source": "https://github.com/huggingface/lerobot/pull/5457",
        "meta": [
          "12 月 2 日 22:19 合入",
          "AV1 / MP4 / WebP",
          "Rerun / Foxglove"
        ]
      },
      {
        "category": "机器人仿真 / 关节力传感器初始化",
        "level": "DEC 03 MAIN",
        "title": "Isaac Lab 提前准备关节 wrench 绑定",
        "summary": "OVPhysX 在原生克隆和热身后、延迟渲染复制前准备物理消费者。这样公开的 PHYSICS_READY 回调开始时，关节力和接触传感器已经就绪。",
        "why": "适合大批量带相机的灵巧操作仿真。Threadripper PRO 3975WX、RTX PRO 6000 Blackwell、1225 个环境和 64×64 RGB 相机下，关节绑定诊断耗时约 159→7.59 ms，总启动中位数为 17.713→17.485 秒。作者给出 73 项针对性测试和逐位相同的 RGB/观测/wrench 对照。需要对应 OVPhysX、OVRTX、OVStage 版本，结果来自仿真。",
        "source": "https://github.com/isaac-sim/IsaacLab/pull/9333",
        "meta": [
          "12 月 3 日 09:41 合入",
          "关节力 / 接触 / RGB",
          "1225 环境仿真对照"
        ]
      },
      {
        "category": "编码 Agent / MCP 会话恢复",
        "level": "DEC 03 DEV",
        "title": "OpenCode 识别旧 MCP 服务端丢失会话的 HTTP 400",
        "summary": "带有旧会话 ID 的连接收到 No valid session ID provided 时，会按会话过期处理，重新初始化并重试调用。此前可能显示连接正常，工具却持续失败。",
        "why": "适合接入会重启的本地或远程 MCP 服务端。此规则限定在 legacy 会话连接和特定错误正文，作者用纯文本与 JSON-RPC 两种响应做回归。采用含补丁的 dev 构建即可，原服务端配置仍需有效。测试覆盖连接恢复，对外部有副作用工具仍应核对操作结果。没有任务成功率或权限隔离基准。",
        "source": "https://github.com/anomalyco/opencode/pull/67897",
        "meta": [
          "12 月 3 日 09:41 合入 dev",
          "MCP / HTTP 400",
          "重新初始化与重试"
        ]
      },
      {
        "category": "数据库内核 / 嵌套列表哈希",
        "level": "DEC 03 MAIN",
        "title": "DuckDB 只哈希列表真正引用的子元素",
        "summary": "UNNEST 结构体后，列表可能只引用巨大 child vector 的小部分。补丁检测这种稀疏引用，只为当前行实际访问的元素计算哈希，保持列表哈希结果一致。",
        "why": "适合用本地 DuckDB 分析嵌套结构和数组数据的人。作者 2000 万元素、16 线程、release build 的 GROUP BY 三次对照从约 33.5–33.7 秒降到 0.89–0.98 秒。DISTINCT 和列表连接也受益，未提供测试机规格。需要含提交的源码或开发构建，MIT。此收益针对稀疏引用的嵌套列表，普通标量查询应另测。",
        "source": "https://github.com/duckdb/duckdb/pull/29703",
        "meta": [
          "12 月 3 日 00:42 合入",
          "UNNEST / LIST / GROUP BY",
          "指定数据 16 线程对照"
        ]
      },
      {
        "category": "浏览器游戏 / 渡船调度",
        "level": "DEC 02 UPDATE · 趣味发现 / 非今日发布",
        "title": "Tideline｜四辆车，两艘船，三拍够不够",
        "summary": "每次出航或等待都消耗一拍，要提前看下一批乘客。先试第 6 关 The Narrows，再挑战单航道、骑车人和潮汐带来的安排变化。建议 5–15 分钟。",
        "why": "免费网页游戏，电脑或手机可玩，提供中文和英文。进度保存在当前浏览器，清理站点数据前留意存档。需联网加载，离线、账号要求和源码授权未确认。作者披露美术、文字与代码使用生成式 AI 并做人工验证。",
        "source": "https://cicada-tideline.itch.io/tideline",
        "meta": [
          "约 5–15 分钟",
          "中文 / 手机或电脑",
          "30 个手工编排关卡",
          "未实际试玩"
        ],
        "sourceLabel": "作者页面",
        "playUrl": "https://cicada-tideline.itch.io/tideline",
        "playLabel": "在线玩或查看下载"
      },
      {
        "category": "浏览器游戏 / 重力旋转对战",
        "level": "DEC 02 · 趣味发现 / 非今日发布",
        "title": "Dead End Customs｜转动整盘方块，再挑时机盖章",
        "summary": "把同色小魂灵连成四个以上，转动整个托盘让重力重新整理。可以早盖章清空，也可以攒起大群，一次把压力送给对手。建议先体验 10–20 分钟。",
        "why": "完整游戏免费。浏览器适合电脑键盘或手柄，也有 Windows 10/11、Intel Mac 和 Apple Silicon Mac 下载，作者标明单机包可离线。手机、下载账号要求和源码授权未确认。浏览器需联网加载。",
        "source": "https://gachagachagames.itch.io/dead-end-customs",
        "meta": [
          "约 10–20 分钟",
          "键盘 / 手柄",
          "免费 / Windows / Mac",
          "未实际试玩"
        ],
        "sourceLabel": "作者页面",
        "playUrl": "https://gachagachagames.itch.io/dead-end-customs",
        "playLabel": "在线玩或查看下载"
      },
      {
        "category": "浏览器游戏 / 雪球生存",
        "level": "DEC 02 · 趣味发现 / 非今日发布",
        "title": "Penguin Expedition｜撑过六分钟的雪球弹幕",
        "summary": "企鹅自动向上射击，你左右移动对准敌人。升级从三种技能里选一个，尝试反弹雪球、旋转鱼或雪人炮塔，每两分钟迎战一次首领。",
        "why": "作者页面提供网页入口，用左右方向键或拖动操作。支持英语和韩语，进度保存在浏览器，可用收集的贝壳做永久升级。建议一局 6 分钟。离线、账号、手机兼容和源码授权未确认，需联网加载。",
        "source": "https://wlgur3478.itch.io/penguin-expedition",
        "meta": [
          "一局 6 分钟",
          "左右移动 / 自动射击",
          "浏览器存档",
          "未实际试玩"
        ],
        "sourceLabel": "作者页面",
        "playUrl": "https://wlgur3478.itch.io/penguin-expedition",
        "playLabel": "在线玩或查看下载"
      }
    ],
    "deepDive": {
      "title": "奖励曲线贴回视频后，先找模型在哪里误判",
      "text": "奖励分数升高，可能对应抓住目标，也可能只是相机或物体遮挡变化。LeRobot 新工具把分数与同一回合的视频对齐，并按信号自己的单位绘图，避免把剩余秒数等信号硬挤到 0–1。SARM 还能同时显示预测子任务、标注子任务与真实进度。先挑一个成功回合和一个失败回合，用同一奖励模型打分，检查接触目标、抬起、放下三个阶段曲线是否符合视频。可视化能帮助定位数据或奖励问题，之后仍需要留出评估集和真实任务验证。",
      "source": "https://github.com/huggingface/lerobot/pull/5457"
    },
    "noise": "我的判断是，把稀疏 MoE 的约 2B 激活量当成整机内存门槛，会高估轻量部署的成熟度。Nucleus-Image 的 17B 专家权重之外还有 8B 文本编码器和 VAE，offload 能减少显存压力，也会引入传输与主存成本。"
  },
  {
    "date": "2026-12-02",
    "label": "DEC 02",
    "pulse": "本期最容易动手验证的是两处本地视觉推理更新：Diffusers 接入 INT8 ConvRot 检查点，stable-diffusion.cpp 给出了 MiniMax H3 VAE 阶段的硬件对照。LeRobot 则把真正生成新动作的成本单独测出来。",
    "metrics": [
      {
        "value": "10",
        "label": "今日条目"
      },
      {
        "value": "6",
        "label": "本地可部署"
      },
      {
        "value": "1",
        "label": "具身进展"
      },
      {
        "value": "1",
        "label": "FPGA / EDA"
      }
    ],
    "items": [
      {
        "category": "图像生成 / INT8 ConvRot 量化",
        "level": "DEC 01 MAIN · 非今日发布",
        "title": "Diffusers 可直接读取 Comfy 的预量化检查点",
        "summary": "from_single_file 配合 ComfyQuantizationConfig 按层识别量化格式，复用 Comfy-Kitchen 的线性算子。检查点拆分、拼接权重时，量化元数据也随之转换。",
        "why": "适合把已有 Comfy 模型接到 Python 推理脚本。上游示例使用 Z-Image-Turbo INT8 ConvRot、BF16 计算、CPU offload 和 1024×1024 八步采样。需要含补丁的 Diffusers、comfy-kitchen 0.2.41+ 和 accelerate。Diffusers 为 Apache-2.0，模型许可另核对。未公布最低显存和跨 GPU 对照。",
        "source": "https://github.com/huggingface/diffusers/pull/15209",
        "meta": [
          "12 月 1 日 15:49 合入",
          "预量化加载 / BF16 计算",
          "开发分支安装"
        ]
      },
      {
        "category": "视频生成 / VAE 编解码加速",
        "level": "DEC 01 MAIN · 非今日发布",
        "title": "stable-diffusion.cpp 缩短 MiniMax H3 的 VAE 编解码阶段",
        "summary": "编码端融合填充、归一化和激活，解码端减少复制并融合 FFN，还降低了 CPU 分块拼接开销。",
        "why": "继四步 pi-H3 适配器之后，本次优化覆盖原生视频 VAE。RTX 4090、864×480、124 帧、20 GiB 显存预算下，CUDA 编码归一化融合对照从 17.08 秒到 13.15 秒，解码 FFN 后六块平均从 0.880 到 0.670 秒/块。数字覆盖指定阶段。代码 MIT，采用需含新内核的构建和原 H3 权重，整段出片速度仍要测采样和媒体处理。",
        "source": "https://github.com/leejet/stable-diffusion.cpp/pull/2476",
        "meta": [
          "12 月 1 日 23:17 合入",
          "CUDA / Vulkan 对照",
          "RTX 4090 / 20 GiB 预算"
        ]
      },
      {
        "category": "视频生成 / C API 媒体输入",
        "level": "DEC 02 MAIN",
        "title": "DGL 统一图像音视频输入，并用 FFmpeg 扩展格式",
        "summary": "stable-diffusion.cpp 的 CLI 与服务端共用媒体读写逻辑。一次调用可混合命名张量和二进制缓冲区，内置编解码器不支持的音视频格式走 FFmpeg。",
        "why": "适合把生成模型嵌入本地视频工具。FFmpeg 从 SD_FFMPEG_PATH 或 PATH 查找，媒体通过内存传递。代码 MIT，FFmpeg 的许可依安装版本。C 输入描述符从 sd_dgl_tensor_input_t 变成 sd_dgl_input_t，现有绑定需更新后重新编译。显存取决于所选模型，本次没有端到端速度基准。",
        "source": "https://github.com/leejet/stable-diffusion.cpp/pull/2480",
        "meta": [
          "12 月 2 日 02:37 合入",
          "C API 类型更新",
          "FFmpeg / 内存输入"
        ]
      },
      {
        "category": "具身智能 / 策略性能评测",
        "level": "DEC 02 MAIN",
        "title": "LeRobot 新基准测每次真正生成动作的耗时",
        "summary": "新增 profile_policies.py，在固定数据批次上测新动作推理、训练更新延迟和 CUDA 峰值内存。推理前重置策略状态，避免动作队列缓存命中掩盖模型调用。",
        "why": "适合选择本地 VLA、比较硬件或排查训练变慢。基准排除下载、预处理、热身和追踪，训练复用 update_policy。示例采用 CUDA、ACT、PushT 数据的一集和 batch 1。需要对应策略依赖、权重和数据，显存随策略变化。昨天关注仿真镜像，本次是测量工具，未新增机器人、传感器、权重或实机成功率。",
        "source": "https://github.com/huggingface/lerobot/pull/3389",
        "meta": [
          "12 月 2 日 05:18 合入",
          "新动作延迟 / 训练更新",
          "固定数据批次 / CUDA"
        ]
      },
      {
        "category": "FPGA / Gowin DSP 约束",
        "level": "DEC 01 MAIN · 非今日发布",
        "title": "nextpnr 修正 PADD 的 DSP 配对与链尾标记",
        "summary": "PADD 采用与 MULT 一样的配对位置限制。另一提交仅在 SBO/SBI 链末尾打标记，解决单独 PADD 比厂商多设置一个熔丝的差异。",
        "why": "适合使用 Gowin PADD9/PADD18 的 RTL 工程。与昨天 BSRAM 的双板故障记录相比，这次来自 DSP 属性测试和厂商位流对照。链尾差异尚未证明会导致实板异常。用含提交的 nextpnr、对应 Yosys 和器件数据库复现，作者未提供新增 Fmax、LUT/DSP 数量或板级性能数据。",
        "source": "https://github.com/YosysHQ/nextpnr/pull/1963",
        "meta": [
          "12 月 1 日 17:22 / 17:25 合入",
          "PADD9 / PADD18",
          "属性测试 / 位流对照"
        ],
        "playUrl": "https://github.com/YosysHQ/nextpnr/pull/1967",
        "playLabel": "查看链尾标记修复"
      },
      {
        "category": "自托管相册 / iOS 内存管理",
        "level": "DEC 02 MAIN",
        "title": "Immich 限制大原图并发解码，降低快速划图时的内存峰值",
        "summary": "iOS 对解码后超过 100 MB 的原图单独排队，一次解一张，轮到之前已取消的请求直接跳过。",
        "why": "适合在旧 iPhone 上浏览高像素照片的自托管用户。作者在 2 GB RAM、iOS 16.7 的 iPhone 8 上快速滑过六张 48 MP 照片，旧版被系统终止，新版两次测试存活。代价是停下后完整图等待约 0.9–1.6 秒。仍有手动测试崩溃，大单图也可能超限。需要含补丁的 iOS 客户端，配套原服务端，本次无需 GPU。",
        "source": "https://github.com/immich-app/immich/pull/33775",
        "meta": [
          "12 月 2 日 02:28 合入",
          "iPhone 8 / 48 MP",
          "原图解码串行"
        ]
      },
      {
        "category": "本地 LLM 推理 / Hexagon 量化内核",
        "level": "DEC 02 MAIN",
        "title": "llama.cpp 分散 IQ2_XXS 查表的地址冲突",
        "summary": "Hexagon 后端把小型量化网格表复制到 VTCM 的不同位置，让多条向量 lane 分摊读取地址。裁剪严重的权重会反复读同一表项，容易使 gather 串行化。",
        "why": "适合已经使用 Qualcomm Hexagon 后端和 IQ2_XXS 权重的人。与昨天 NVIDIA KV 缓存修复不同，本次优化量化权重解码。PR 给出多模型对照，但维护者合入前简化过实现，本期不引用原草案速度作为最终提交收益。需要支持该后端的设备、SDK 和构建，具体 SoC、整机内存下限及手机兼容清单未在合入说明明确。代码 MIT。",
        "source": "https://github.com/ggml-org/llama.cpp/pull/33407",
        "meta": [
          "12 月 2 日 04:28 合入",
          "Qualcomm / VTCM / IQ2_XXS",
          "开发者构建"
        ]
      },
      {
        "category": "浏览器游戏 / 数字连线消除",
        "level": "DEC 01 UPDATE · 趣味发现 / 非今日发布",
        "title": "Addmancer｜连出目标数，把浮岛从雾里拉起来",
        "summary": "拖过相邻数字凑目标和，四个、五个以上的组合还有额外效果。遇到难关可以让 Show me 慢放一套解法，再中途接手。建议先玩 10 分钟。",
        "why": "电脑鼠标或手机触屏，支持键盘和减少动态效果。网页免费开放前三岛与 Endless Drift，完整版 3.99 美元，提供 Windows、macOS、Linux 下载并由作者标明可离线。可复制存档码迁移进度。账号要求及源码授权未确认，美术和代码含 AI 辅助。",
        "source": "https://creouts.itch.io/addmancer",
        "meta": [
          "约 10 分钟",
          "免费网页 Demo / 完整版 $3.99",
          "可导出存档码",
          "未实际试玩"
        ],
        "sourceLabel": "作者页面",
        "playUrl": "https://creouts.itch.io/addmancer",
        "playLabel": "在线玩或查看下载"
      },
      {
        "category": "浏览器游戏 / 拉丁方与搭桥",
        "level": "DEC 01 · 趣味发现 / 非今日发布",
        "title": "Latin Islands｜既填数字，也搭桥",
        "summary": "每行每列的数字要唯一，每座岛的桥数又要等于岛上数字，所有岛还得连成一片。两种规则交替推理，适合先挑小棋盘试 5–15 分钟。",
        "why": "作者提供网页入口，滑动连桥、点击填数，电脑鼠标或触屏均可尝试。网页可直接打开，完整收费情况、账号、离线和源码授权未确认。作者称可以保存进度，清理浏览器站点数据前应先核对存档。每日排行榜列在 Android 版功能中。",
        "source": "https://birtley.itch.io/latin-islands",
        "meta": [
          "约 5–15 分钟",
          "网页 / 数字逻辑",
          "每日题 / 多难度",
          "未实际试玩"
        ],
        "sourceLabel": "作者页面",
        "playUrl": "https://birtley.itch.io/latin-islands",
        "playLabel": "在线玩或查看下载"
      },
      {
        "category": "浏览器游戏 / 机械装配解谜",
        "level": "DEC 01 · 趣味发现 / 非今日发布",
        "title": "从零组一块表｜30 个零件能不能滴答起来",
        "summary": "把桌面上的零件拖到机芯基板，再上发条，观察倒转、卡住和失控等症状。v1.3 在相同失败出现两次后给出原因与修复提示。",
        "why": "免费网页入口，适合电脑鼠标拖拽，建议 15–20 分钟。游戏文字暂为日语，作者页有英文介绍。需联网加载，手机、离线、账号和源码授权未确认。已装入却被遮住的零件可以从部件框送回桌面。",
        "source": "https://kiko-works.itch.io/zero-tokei",
        "meta": [
          "约 15–20 分钟",
          "日语 / 鼠标拖拽",
          "v1.3 失败提示",
          "未实际试玩"
        ],
        "sourceLabel": "作者页面",
        "playUrl": "https://kiko-works.itch.io/zero-tokei",
        "playLabel": "在线玩或查看下载"
      }
    ],
    "deepDive": {
      "title": "先分清动作队列与模型调用，再比较 VLA 延迟",
      "text": "许多机器人策略一次生成一段动作，控制循环随后逐个取出。直接测 select_action 的平均耗时，会把廉价的队列读取与昂贵的新动作生成混在一起。LeRobot 新基准在每个样本推理前重置策略状态，训练侧复用正式更新函数，并把配置、结果 JSON 和可选追踪作为产物保存。它排除了预处理、下载和热身，所以还需要另测相机输入、通信和执行器控制。下一步可在自己的 GPU 上选 ACT 与一个 VLA，固定数据、批次和精度，分别记录新动作延迟、动作块长度、峰值显存与完整闭环频率，再判断能否部署。",
      "source": "https://github.com/huggingface/lerobot/pull/3389"
    },
    "noise": "我的判断是，编解码阶段缩短约两成容易被读成整条视频生成流程也缩短两成。MiniMax H3 的公开数字覆盖归一化与 FFN 等具体对照，采样、文本编码和写盘仍占时间。整条流程的收益应对同一输入做总耗时测试。"
  },
  {
    "date": "2026-12-01",
    "label": "DEC 01",
    "pulse": "超分后的颜色和亮度可以在 ComfyUI 用原片校正。硬件侧值得看一眼 Gowin BSRAM 的双板验证，机器人仿真则多了复用已有环境镜像的部署路径。",
    "metrics": [
      {
        "value": "11",
        "label": "今日条目"
      },
      {
        "value": "7",
        "label": "本地可部署"
      },
      {
        "value": "1",
        "label": "具身进展"
      },
      {
        "value": "1",
        "label": "FPGA / EDA"
      }
    ],
    "items": [
      {
        "category": "超分辨率 / 小波颜色校正",
        "level": "DEC 01 TAG",
        "title": "ComfyUI 0.47.0 用原片校正超分后的局部色偏",
        "summary": "Transfer Color 新增 wavelet 模式，把参考图的低频色彩和亮度与处理图的细节结合。颜色迁移现也保留目标图的 alpha。",
        "why": "适合超分后颜色漂移或亮暗不均的素材。参考图用同一张图的处理前版本，视频保持时序对齐。代码随 GPL-3.0 的 0.47.0 标签提供，颜色节点本身无需下载模型。上游未报告显存和吞吐，对长视频可分段试。",
        "source": "https://github.com/Comfy-Org/ComfyUI/pull/18073",
        "meta": [
          "12 月 1 日 06:33 合入",
          "0.47.0 标签 / 小波分解",
          "RGBA 保留透明度"
        ],
        "playUrl": "https://github.com/Comfy-Org/ComfyUI/releases/tag/v0.47.0",
        "playLabel": "查看 0.47.0"
      },
      {
        "category": "图像处理 / 深度与材质估计",
        "level": "DEC 01 MAIN",
        "title": "Marigold V2 的 ComfyUI 蓝图修正采样模式",
        "summary": "深度、表面法线和反照率三个内置蓝图把 flow 改为 img_to_img_velocity，shift 保持 1.73。原问题报告中，旧设置生成的反照率接近整张灰图。",
        "why": "适合用单张图提取深度或材质图，尤其是已保存旧蓝图的用户。用 0.47.0 重新插入蓝图，或核对保存工作流的采样节点。Marigold V2 走 Qwen-Image-Edit-2509 和任务 LoRA，模型占用随权重版本变化。此改动更新工作流配置，权重仍用原版。",
        "source": "https://github.com/Comfy-Org/ComfyUI/pull/18075",
        "meta": [
          "12 月 1 日 03:04 合入",
          "图生图速度参数化",
          "深度 / 法线 / 反照率"
        ]
      },
      {
        "category": "视频生成 / 去噪显存管理",
        "level": "DEC 01 MAIN",
        "title": "InvokeAI 按 Wan 模型和帧尺寸预留去噪工作显存",
        "summary": "缓存根据潜变量 token 数，为不同 Wan 专家、精度和 LoRA 路径估算前向工作区。SageAttention 副本放不下时，对本次注意力调用回退到 SDPA。",
        "why": "适合碰到 OOM 或 Windows 共享内存换页的 Wan 用户。昨天修的是组件记录，这次针对去噪内存。A14B BF16 的 720p×81 帧示例将工作区预算从默认 3 GB 下限提到约 14.9 GiB。估算样本来自 Linux ROCm W7900，作者未在 24 GB NVIDIA 卡复验整条 Wan 流程。",
        "source": "https://github.com/invoke-ai/InvokeAI/pull/10365",
        "meta": [
          "12 月 1 日 09:23 合入",
          "Wan A14B / TI2V-5B",
          "ROCm 校准 / CUDA 待验证"
        ]
      },
      {
        "category": "FPGA / Gowin BSRAM 综合映射",
        "level": "NOV 30 MAIN · 非今日发布",
        "title": "Yosys 与 nextpnr 回避 Gowin BSRAM 的未用地址位问题",
        "summary": "Yosys 在 Gowin 和 GW5A 映射中，将特定宽度下地址和 byte enable 组合里的未用位置 1。nextpnr 的相关变更也把需要填补的未用位接高。",
        "why": "适合用开源链综合 Gowin BRAM 的开发者。作者和另一维护者在两块 Tang Primer 20K 的不同物理 BSRAM 块上重现失败，连厂商位流也有失败案例，两块板各自接高后通过。可用包含两项变更的 Yosys、nextpnr Gowin 和板卡复核实际读写。没有跨批次、GW5A 实板、时序或资源对照。",
        "source": "https://github.com/YosysHQ/nextpnr/commit/188bf1ca2",
        "meta": [
          "11 月 30 日 20:58 / 23:39",
          "Tang Primer 20K / 双板经验",
          "Yosys + nextpnr"
        ],
        "playUrl": "https://github.com/YosysHQ/yosys/commit/52757b390",
        "playLabel": "查看 Yosys 补丁"
      },
      {
        "category": "机器人仿真 / EnvHub 发布",
        "level": "NOV 30 MAIN · 非今日发布",
        "title": "LeRobot EnvHub 接受自带的仿真容器",
        "summary": "环境仓库可提交 envhub.Dockerfile，只安装自身仿真器。服务端从宿主 LeRobot 源码叠加在镜像上，依赖安装受镜像已有版本约束，冲突时停止构建。",
        "why": "此前 EnvHub 迁到 Spaces，这次允许维护者复用现有仿真发行镜像。需要 Docker、镜像中可写入构建的虚拟环境，以及与客户端匹配的 LeRobot 源码。验证覆盖无 GPU CI 和非 root 简单环境的回合运行。机器人、传感器与 GPU 需求由所选仿真环境决定，本次没有新增权重、训练数据或实机结果。",
        "source": "https://github.com/huggingface/lerobot/pull/5508",
        "meta": [
          "11 月 30 日 22:39 合入",
          "Docker / VIRTUAL_ENV",
          "仅仿真集成验证"
        ]
      },
      {
        "category": "本地 LLM 推理 / CUDA KV 缓存",
        "level": "DEC 01 MAIN",
        "title": "llama.cpp 避免空闲会话拖慢 CUDA 的部分解码路径",
        "summary": "统一 KV 缓存模式下，符合条件的向量 Flash Attention 内核直接访问当前序列列出的 K/V 行，省去整块缓存转成 FP16。F16、切片多查询或缺少向量内核的组合保留原路径。",
        "why": "适合在 NVIDIA 上跑长上下文多会话的人。RTX PRO 6000 的双槽 Qwen3-4B Q4_K_M 基准中，另一槽有 34k 空闲 token 时，Q8_0 KV 的中位耗时从 7.97 降至 3.02 ms/token，空槽原基线为 3.14 ms。作者这组前后测量来自 rebase 前的补丁，测试只覆盖这张 CUDA 卡和指定负载。采用需含该提交的构建，代码 MIT。",
        "source": "https://github.com/ggml-org/llama.cpp/pull/32520",
        "meta": [
          "12 月 1 日 12:40 主分支",
          "Q8_0 KV / 2 会话",
          "RTX PRO 6000"
        ],
        "playUrl": "https://github.com/ggml-org/llama.cpp/commit/5b1ba66b5",
        "playLabel": "查看主分支提交"
      },
      {
        "category": "编码 Agent / 工具参数校验",
        "level": "DEC 01 DEV",
        "title": "OpenCode 工具输入与输出可复用 Standard Schema",
        "summary": "开发分支在原有 Effect Schema、JSON Schema 之外支持兼容 Standard JSON Schema 转换的模式。开发者可以用 Zod 或 ArkType 同时定义运行时校验和发送给模型的工具描述。",
        "why": "昨天关注的是长日志截断，本次适合开发 TypeScript 工具插件的人。PR 指出 Zod 4.2+ 可直接使用，Valibot 需转换适配。先在开发构建试一个能拒绝错误输入、也能校验输出的工具。此提交聚焦类型和校验，未提供权限隔离或模型任务成功率数据。",
        "source": "https://github.com/anomalyco/opencode/commit/0edead793",
        "meta": [
          "12 月 1 日 10:05 开发分支",
          "Zod / ArkType / Valibot",
          "工具输入与输出"
        ]
      },
      {
        "category": "异步运行时 / 定时器精度",
        "level": "NOV 30 MAIN · 非今日发布",
        "title": "Tokio 修正毫秒内的小数偏差造成的额外等待",
        "summary": "两个调度器计算等待时长时使用精确已过时间，同时保留截止时间向上取整的行为。作者复现中，从暂停时钟的 0.9 ms 等到 17 ms 的刻度，旧实现会到 17.9 ms。",
        "why": "适合处理超时、重试窗口和虚拟时钟测试的 Rust 开发者。补丁包含有无 I/O 的暂停时钟回归。采用主分支源码或等待正式发版，MIT。实际计时仍受系统轮询粒度影响。",
        "source": "https://github.com/tokio-rs/tokio/pull/8679",
        "meta": [
          "11 月 30 日 22:38 合入",
          "Rust / Tokio time",
          "暂停时钟回归"
        ]
      },
      {
        "category": "纸上游戏 / 邮路逻辑解谜",
        "level": "DEC 01 · 趣味发现",
        "title": "The Last Mailbag｜用 24 张票拼出一封电报",
        "summary": "失踪邮袋的位置藏在一封电报里。每解一道时钟、邮戳或路线题就得到一个字母。建议先花 10–15 分钟试前四张票。",
        "why": "作者提供英语和法语的 A4、Letter PDF 及文本版。前四题可免费下载，完整版标价 3 美元。用电脑或手机读题，也可打印后用笔离线玩。账号要求及源码授权未确认。",
        "source": "https://heures-creuses.itch.io/the-last-mailbag",
        "meta": [
          "12 月 1 日 12:21 发布",
          "约 10–15 分钟 / 英语或法语",
          "免费前四题 / 完整版 $3"
        ],
        "playUrl": "https://heures-creuses.itch.io/the-last-mailbag",
        "playLabel": "获取作者试玩文件",
        "sourceLabel": "作者页面"
      },
      {
        "category": "浏览器游戏 / 节日三消",
        "level": "DEC 01 · 趣味发现 / 非今日发布",
        "title": "Christmas Tree｜用三消给树赚挂饰",
        "summary": "交换挂球做三消，再到 3D 房间里旋转圣诞树、布置装饰。作者安排了 12 月 1–24 日的每日谜题。常驻棋盘没有步数限制。",
        "why": "网页用电脑鼠标或手机触屏，作者写明无需账号，免费棋盘可直接打开。建议先玩 5–10 分钟。需联网加载，离线和源码授权未确认。浏览器站点数据清除前可先保存树的图片。",
        "source": "https://grokcodereliant.itch.io/bare-tree",
        "meta": [
          "约 5–10 分钟",
          "网页 / 手机或电脑",
          "常驻免费棋盘"
        ],
        "playUrl": "https://grokcodereliant.itch.io/bare-tree",
        "playLabel": "在线玩",
        "sourceLabel": "作者页面"
      },
      {
        "category": "浏览器游戏 / 脑筋急转弯合集",
        "level": "NOV 24 · 趣味发现 / 非今日发布",
        "title": "Nomizo｜用秤称箱子，借灯塔记暗礁",
        "summary": "三十多种短关卡。可以先试天平称箱、看灯塔一闪后凭记忆绕暗礁，或者在出租车调度里平衡载客和加油。",
        "why": "网页版免费且无需账号，作者列出键盘、鼠标和触控，也有 Windows 与 Linux 下载。建议 5–15 分钟，随手换关卡。网页版需联网打开，离线与源码授权未确认。",
        "source": "https://grylpa.itch.io/nomizo",
        "meta": [
          "约 5–15 分钟",
          "网页 / Windows / Linux",
          "免费网页版"
        ],
        "playUrl": "https://grylpa.itch.io/nomizo",
        "playLabel": "在线玩或下载",
        "sourceLabel": "作者页面"
      }
    ],
    "deepDive": {
      "title": "用小波颜色迁移保留超分的细节",
      "text": "小波法把处理图的高频细节与参考图的低频亮度、颜色重新组合。全图直方图或 Lab 统计能拉近整体分布，局部一块发暗或错色时反而可能牵动别处。适合用与结果几何对齐的原始图或原视频逐帧当参考。先选同一组素材比较关闭校正、全局迁移和 wavelet，重点检查边缘、肤色和平坦区域。镜头运动、裁剪错位或帧对应错误可能带来色块和闪烁，透明图也值得拿一张检查 alpha 是否原样保留。",
      "source": "https://github.com/Comfy-Org/ComfyUI/pull/18073"
    },
    "noise": "我的判断是，把显存预留量调高之后就能在任意 24 GB 卡顺畅生成 720p 视频的说法容易被高估。InvokeAI 的曲线拟合来自 AMD 上的局部测量。分辨率、帧数、量化和实际注意力后端都影响能否出片与耗时。"
  },
  {
    "date": "2026-11-30",
    "label": "NOV 30",
    "pulse": "本期最值得试的是 Blender 时间线里的 Kandinsky 超分。InvokeAI 和 Isaac Lab 各修正了一处复现容易踩的坑，分别涉及记录生成图实际加载的模型，以及在仿真重置前保存回合结果。",
    "metrics": [
      {
        "value": "11",
        "label": "今日条目"
      },
      {
        "value": "7",
        "label": "本地可部署"
      },
      {
        "value": "1",
        "label": "具身进展"
      },
      {
        "value": "1",
        "label": "FPGA / EDA"
      }
    ],
    "items": [
      {
        "category": "超分辨率 / Blender 视频剪辑",
        "level": "NOV 27 MAIN · 非今日发布",
        "title": "Pallaidium 把 Kandinsky 2.0 超分接入 Blender 时间线",
        "summary": "选图像或视频片段就能放大。静态图走单步 2×/4×，视频走两步 2×/2.25×/4×，插件支持保留源音轨。",
        "why": "适合修复旧素材或批量处理剪辑片段。作者报告图像 FP8 权重约 4 GB、峰值约 7.5 GB 显存，RTX 4090 处理 720p 图像约 4 秒。视频 BF16 下载约 16.6 GB、峰值约 11 GB，支持最多 361 帧。两套 Kandinsky 权重标注 MIT。这些是插件作者的测量，显存还会受片段和其他任务影响。",
        "source": "https://github.com/tin2tin/Pallaidium/blob/main/README.md#change-log",
        "meta": [
          "11 月 27 日 17:21 提交",
          "图像 FP8 / 视频 BF16",
          "Blender 插件"
        ],
        "playUrl": "https://huggingface.co/kandinskylab/Kandinsky-6.0-VSR-2.0-distilled2steps-Diffusers",
        "playLabel": "视频模型卡"
      },
      {
        "category": "视频生成 / 蒸馏适配器",
        "level": "NOV 30 MAIN",
        "title": "stable-diffusion.cpp 增加 MiniMax H3 四步音视频示例",
        "summary": "DGL 加载器按规范化名称和形状替换部分基础权重，同时从同一 pi-H3 适配器加载 LoRA。官方示例联合采样潜变量，再分别解码视频和声音。",
        "why": "适合在现有 C++ 推理环境验证短片工作流。这是继 LingBot CUDA 融合后新增的 H3 适配器加载与音视频示例。需要对应的裁剪版 H3、适配器和原生音视频 VAE。代码为 MIT，权重另看各自许可，特定适配器还需匹配的解码头。合入说明没有公开最低显存或整条流程计时。",
        "source": "https://github.com/leejet/stable-diffusion.cpp/pull/2468",
        "meta": [
          "11 月 30 日 01:29 合入",
          "DGL / LoRA / 权重覆盖",
          "四步采样示例"
        ]
      },
      {
        "category": "图像生成 / 工作流复现",
        "level": "NOV 29 MAIN · 非今日发布",
        "title": "InvokeAI 从实际运行的图记录模型组件",
        "summary": "Generate、Canvas 和 Upscale 开始从加载节点记录实际使用的模型组件。Recall All 与 Remix 可恢复 FLUX.2 组件来源、VAE 精度和色彩补偿等设置。",
        "why": "适合反复修改同一批图的创作者和工作流维护者。这次解决记录与真实执行不一致的问题。补丁作者比较了 254 个固定用例并加入回归测试。采用需含该提交的构建和原模型组件，最低显存仍由所选模型决定。",
        "source": "https://github.com/invoke-ai/InvokeAI/pull/10280",
        "meta": [
          "11 月 29 日 23:30 合入",
          "图像元数据 1.4.0",
          "生成 / 画布 / 放大"
        ]
      },
      {
        "category": "FPGA / Yosys 网表可视化",
        "level": "NOV 28 MAIN · 非今日发布",
        "title": "Yosys show 支持把多个模块打包到一张图",
        "summary": "新增 show -pack，可在一份 SVG 里展示多个模块。PR 提供含顶层和子模块的短 SystemVerilog 示例。",
        "why": "适合检查层次连接、整理综合结果或制作课程图。使用含补丁的 Yosys 主分支和 Graphviz，运行 show -pack -format svg -prefix demo -viewer none 即可查看示例。不需要开发板或器件数据库。本次更新未涉及综合时序、逻辑资源或器件支持。",
        "source": "https://github.com/YosysHQ/yosys/pull/6517",
        "meta": [
          "11 月 28 日 05:27 合入",
          "Graphviz / SVG",
          "通用 RTL 网表"
        ]
      },
      {
        "category": "具身智能 / 仿真训练评测",
        "level": "NOV 30 MAIN",
        "title": "Isaac Lab 让 RLinf 读取自动重置前的成功状态",
        "summary": "支持在仿真 worker 注册外部任务，保留独立训练与评估配置。动作块中途触发重置时，从重置前的观测保留首个已结束回合的结果。",
        "why": "适合用 RLinf 批量训练或评估视觉策略的人。代码已合入，作者用 16 动作块检查了 CPU 回归，并做了 PhysX/RTX 仿真冒烟。三路 RGB 图像预处理用 A100 80 GB 测量，此卡是样例设备。适配需要 Isaac Lab、Isaac Sim 和相应 RLinf 配方。本次更新没有新权重、数据集或真实机器人结果。",
        "source": "https://github.com/isaac-sim/IsaacLab/pull/9217",
        "meta": [
          "11 月 30 日 13:57 合入",
          "RLinf / 自动重置",
          "仿真与 CPU 回归"
        ]
      },
      {
        "category": "本地 LLM 推理 / MLX 缓存",
        "level": "NOV 30 MAIN",
        "title": "Ollama 按内存压力保留聊天恢复点",
        "summary": "MLX runner 在内存足够时保留前缀恢复点，出现压力时优先回收与新请求匹配较短或较旧的历史。",
        "why": "适合在 Apple Silicon Mac 分支续写、多轮聊天和交替复用上下文。需要含补丁的 MLX 构建。模型量化及内存门槛沿用原配置，Ollama 代码为 MIT。PR 未给出端到端基准，同一模型做对照时可记录冷启动、重新载入和恢复后的首 token 时间。",
        "source": "https://github.com/ollama/ollama/pull/20012",
        "meta": [
          "11 月 30 日 02:03 合入",
          "macOS / Apple Silicon",
          "统一内存 / 前缀缓存"
        ]
      },
      {
        "category": "编码 Agent / 命令输出截断",
        "level": "NOV 30 DEV",
        "title": "OpenCode 让长命令输出保留开头和结尾",
        "summary": "开发分支把首尾片段同时交给模型，在中间标出删去的范围，完整日志仍可从文件读取。实现按字节截断时保留完整 UTF-8 字符。",
        "why": "适合经常把构建日志或代码检索结果交给 Agent 的开发者。可用含该提交的开发构建验证。新增回归覆盖长单行和 CRLF。收益是减少漏读日志起始错误的机会，补丁未改动权限、沙箱或回滚策略，也没有任务成功率对照。",
        "source": "https://github.com/anomalyco/opencode/commit/5b287daab",
        "meta": [
          "11 月 30 日 13:58 开发分支",
          "日志首尾 / 截断提示",
          "完整输出落盘"
        ]
      },
      {
        "category": "数据库内核 / C 扩展 API",
        "level": "NOV 29 MAIN · 非今日发布",
        "title": "DuckDB C API V2 开放连接状态回调",
        "summary": "C 扩展可以按连接和键延迟创建状态，并注册查询开始与结束、事务和 profiling 回调，底层复用现有状态管理器。",
        "why": "适合把连接级缓存或分析逻辑迁到 C 接口的扩展作者。需搭配含新 V2 接口的 DuckDB 源码或开发构建验证，代码为 MIT。可以先读状态析构和查询结束测试。外部数据库扫描器用到的重新绑定回调仍待后续更新。",
        "source": "https://github.com/duckdb/duckdb/pull/29417",
        "meta": [
          "11 月 29 日 22:09 合入",
          "连接级状态 / 生命周期",
          "C API V2"
        ]
      },
      {
        "category": "浏览器游戏 / 拼图塔防",
        "level": "NOV 29 · 趣味发现 / 非今日发布",
        "title": "Tiny Terra｜把城堡塞成一块拼图",
        "summary": "战斗自动进行，你负责把设施拼进城墙。相邻能加成，两座建筑还可以叠出新配方。作者建议一局约 10 分钟。",
        "why": "电脑鼠标或手机触屏，支持横竖屏。作者的 itch.io 网页免费、无广告、无需登录，需联网打开，离线支持及源码授权未确认。进度在浏览器里，清理站点数据会丢失。原生手机版另有测试渠道。",
        "source": "https://irwon.itch.io/tiny-terra",
        "meta": [
          "约 10 分钟",
          "鼠标 / 触屏",
          "免费 / 本地存档"
        ],
        "sourceLabel": "作者页面",
        "playUrl": "https://irwon.itch.io/tiny-terra",
        "playLabel": "在线玩"
      },
      {
        "category": "浏览器游戏 / 农场分工",
        "level": "NOV 29 · 趣味发现 / 非今日发布",
        "title": "圆喵物语：八万牧场｜两只猫经营农场和食堂",
        "summary": "切换两只猫种菜、照顾动物和做饭，也能把另一只派去采集。试玩版开放春天前 14 天，先花 15–20 分钟试试开店。",
        "why": "免费试玩，可自愿赞助。电脑键鼠或手柄，手机横屏触控。网页版需联网打开，嵌入页和独立页的本地存档分开，试玩存档无法导入正式版。作者也提供 Windows 下载和 Android 调试 APK。离线、下载账号要求及源码授权未确认。",
        "source": "https://duicn187532.itch.io/hachiman-farm",
        "meta": [
          "约 15–20 分钟",
          "网页版 / Windows / Android",
          "免费试玩 / 浏览器存档"
        ],
        "sourceLabel": "作者页面",
        "playUrl": "https://duicn187532.itch.io/hachiman-farm",
        "playLabel": "在线玩或下载"
      },
      {
        "category": "桌面小玩具 / 盆栽自动化",
        "level": "NOV 29 · 趣味发现 / 非今日发布",
        "title": "My Plant Shelf｜让小机器人替你浇花",
        "summary": "在桌面上摆盆栽、给植物起名，解锁代播种和浇水的小机器人。建议先留 10 分钟布置一层花架。",
        "why": "作者页提供免费 Windows 试玩包，v0.1.1 约 171 MB。适合桌面短体验，离线、账号、输入设备和源码授权未确认。页面标为开发中。",
        "source": "https://akinyildev.itch.io/my-plant-shelf",
        "meta": [
          "约 10 分钟",
          "Windows ZIP / 171 MB",
          "免费 Demo"
        ],
        "sourceLabel": "作者页面",
        "playUrl": "https://akinyildev.itch.io/my-plant-shelf",
        "playLabel": "官方下载"
      }
    ],
    "deepDive": {
      "title": "在 Blender 里判断两步超分是否适合旧素材",
      "text": "Kandinsky VSR 2.0 替换了超分 DiT 权重，沿用 1.0 的 VAE 和潜空间放大器，在每个分块上做两次去噪评估。Pallaidium 把片段选择、倍数和细节强度接到 Blender 时间线，并保留源音轨。两步只描述去噪，完整耗时还包括编码、分块、解码与输出。选一段带小字、缓慢推镜和细纹理的 5–10 秒素材，用常规缩放做底线，再比较 2× 和更高倍率的文字形状、分块接缝、闪烁与音画同步。记录输入帧数、峰值显存和导出总耗时，决定是否值得批量处理。",
      "source": "https://huggingface.co/kandinskylab/Kandinsky-6.0-VSR-2.0-distilled2steps-Diffusers"
    },
    "noise": "我的判断是，四步音视频示例容易被当成消费级显卡的实时指标。步数只覆盖采样过程，在下载相同权重并测出加载、解码和写盘各阶段耗时前，我会把它看作兼容性进展。"
  },
  {
    "date": "2026-11-27",
    "label": "NOV 27",
    "pulse": "本期最容易复核的进展来自两种测试。LingBot Video 给出了笔记本显卡上的采样对照，Apycula 则用 Tang Primer 25K 把 DSP 功能纳入实板回归。另有 Ming-Image 0.2 的设计图权重和 3 项趣味发现。",
    "metrics": [
      {
        "value": "12",
        "label": "今日条目"
      },
      {
        "value": "8",
        "label": "本地可部署"
      },
      {
        "value": "1",
        "label": "具身进展"
      },
      {
        "value": "1",
        "label": "FPGA / EDA"
      }
    ],
    "items": [
      {
        "category": "图像生成 / 视觉版式设计",
        "level": "NOV 26 MODEL · 非今日发布",
        "title": "Ming-Image 0.2 Design 发布 6B DiT 权重",
        "summary": "0.2 继续用与 0.1 Design 相同的推理接口，面向文字密集的海报、电商图和 UI 草稿。官方支持结构化提示词和多种 2K 宽高比。",
        "why": "适合先验证构图与文字排版的设计工具开发者。官方参考是 Python 3.10+、CUDA PyTorch、BF16、单卡 80 GiB，默认 12 步。代码和权重标注 MIT。可编辑图层仍由单独的 0.1 Design-Layer 或组合工作流处理。消费级量化的完整效果未验证。",
        "source": "https://huggingface.co/inclusionAI/Ming-Image-0.2-Design",
        "meta": [
          "6B 指 DiT",
          "BF16 / 80 GiB 官方验证",
          "MIT / 2K 版式"
        ],
        "playUrl": "https://github.com/inclusionAI/Ming-Image",
        "playLabel": "查看推理代码"
      },
      {
        "category": "视频生成 / CUDA 采样融合",
        "level": "NOV 26 MAIN · 非今日发布",
        "title": "stable-diffusion.cpp 为 LingBot Video 启用调制算子融合",
        "summary": "保留可广播的时间嵌入，并调整计算图以匹配已有的 RMS 调制和残差融合。",
        "why": "适合在有独显的 Windows 笔记本跑短视频。作者在 RTX 5070 Ti Laptop、CUDA 13.4、Dense 1.3B 和量化文本编码器上跑 512×288 的 17 帧，10 步采样平均从 7.68 秒降到 6.19 秒。计算工作区约 514→287 MB。数字只覆盖采样工作区，不是整机显存或完整出片耗时。MoE 30B、Vulkan 和 Metal 未实测。",
        "source": "https://github.com/leejet/stable-diffusion.cpp/pull/2422",
        "meta": [
          "11 月 26 日 21:48 合入",
          "Windows / RTX 5070 Ti Laptop",
          "512×288 / 17 帧"
        ]
      },
      {
        "category": "视频生成 / INT8 ConvRot 兼容",
        "level": "NOV 26 MAIN · 非今日发布",
        "title": "stable-diffusion.cpp 修复 LTX 的 INT8 ConvRot 检查点加载",
        "summary": "ConvRot 缺少分组参数时按 ComfyUI 约定使用 256。音频和视频的 AdaLN 表按 FP32 加载，以匹配 CPU 回退的激活类型。",
        "why": "适合已使用 LTX 量化包和 CPU 卸载的用户。上期关注 Diffusers 的关键帧解码，此次是另一后端的模型加载兼容。需包含补丁的主干构建和匹配模型，原 PR 未给出显存、速度或跨平台结果。代码 MIT，量化权重许可随模型。",
        "source": "https://github.com/leejet/stable-diffusion.cpp/pull/2436",
        "meta": [
          "11 月 26 日 23:50 合入",
          "INT8 ConvRot / FP32 AdaLN",
          "CPU 回退"
        ]
      },
      {
        "category": "图像生成 / Krea-2 LoRA 兼容",
        "level": "NOV 26 MAIN · 非今日发布",
        "title": "InvokeAI 补齐两种 Krea-2 LoRA 的导入映射",
        "summary": "能识别 ComfyUI 格式的稠密增量及偏置，以及 fal 训练导出的原生层名。此前部分文件加载失败或根本没修改目标层。",
        "why": "适合把已有 Krea-2 LoRA 迁到 InvokeAI 的用户。11 月 23 日是接入深度控制，这次改的是普通 LoRA 的格式兼容。需带补丁的主干和对应基模。先用固定种子比较加载前后结果，权重授权仍要看具体下载。",
        "source": "https://github.com/invoke-ai/InvokeAI/pull/10376",
        "meta": [
          "11 月 26 日 14:53 合入",
          "ComfyUI / fal 导出",
          "主干 / 模型兼容"
        ]
      },
      {
        "category": "FPGA / Gowin 实板自检",
        "level": "NOV 27 MAIN · 05:44 北京时间",
        "title": "Apycula 将 GW5A 自检接入 Tang Primer 25K 实板 CI",
        "summary": "先将 PLLA、BSRAM、DSP 等用例移植到开发板，再修正动态 CASISEL 的反向处理，把失败用例加入常规 DSP 批次。",
        "why": "适合维护 Gowin 开源工具链或 DSP RTL 的用户。作者报告主干工具链生成的 DSP 批次在一块 Tang Primer 25K 上通过 5 个测试、24 行结果。可用 Yosys、nextpnr、Apycula 与板卡复核。11 月 25 日报道的是时序数据导出，这次检验功能行为。未提供资源或 Fmax 变化。",
        "source": "https://github.com/YosysHQ/apicula/pull/667",
        "meta": [
          "Tang Primer 25K / GW5A",
          "DSP 5 项 / 24 行",
          "实板功能回归"
        ],
        "playUrl": "https://github.com/YosysHQ/apicula/pull/663",
        "playLabel": "查看实板 CI 测试矩阵"
      },
      {
        "category": "具身智能 / VLA 桌面仿真评测",
        "level": "NOV 26 MAIN · 非今日发布",
        "title": "Isaac Lab 接入 π0.5 的 Franka 桌面仿真评测",
        "summary": "示例通过独立 OpenPI 环境启动推理，每轮重采样桌面物体、桌面与指令，输出成功或超时记录。输入有两路仿真相机，动作是七个绝对关节位置加夹爪。",
        "why": "适合比较策略在不同仿真场景下的覆盖。需 Linux、NVIDIA GPU、Isaac Lab 和约 12.4 GB 可匿名下载的关节位置权重。代码公开，未附新的训练数据或最低显存。作者验证了双场景连通性，两轮均超时，无实体机器人或策略成功率证据。",
        "source": "https://github.com/isaac-sim/IsaacLab/pull/9184",
        "meta": [
          "11 月 26 日 17:58 合入",
          "Franka / 双路 224×224 仿真图像",
          "OpenPI / 12.4 GB 权重"
        ]
      },
      {
        "category": "本地 LLM 推理 / OpenVINO NPU",
        "level": "NOV 27 MAIN · 10:26 北京时间",
        "title": "llama.cpp 为 OpenVINO NPU 扩展 Q4_K 和 Q5_K 词嵌入",
        "summary": "改动也增加了大词表的主机侧嵌入查找、只写 KV 的静态预填选项，并更新编译模型缓存策略。",
        "why": "适合在具备兼容 OpenVINO 驱动的 Intel NPU 主机上实验。需要含 PR 的 llama.cpp 和匹配的模型，启用对应功能后宜分别测冷启动与缓存重用。PR 没有提供消费端吞吐或内存对照，也不意味着任意 Q4_K/Q5_K 模型都能完全驻留 NPU。",
        "source": "https://github.com/ggml-org/llama.cpp/pull/33088",
        "meta": [
          "Intel NPU / OpenVINO",
          "Q4_K、Q5_K 词嵌入",
          "主干 / 需驱动与模型匹配"
        ]
      },
      {
        "category": "编码 Agent / 会话恢复",
        "level": "NOV 27 MAIN · 09:14 北京时间",
        "title": "Codex TUI 恢复时清理已经停止的任务状态",
        "summary": "恢复空闲会话时把历史中仍显示运行的轮次识别为已中断，并退出残留的审查模式。恢复期间更晚开始的真实任务继续显示。",
        "why": "适合经常重新连接终端会话的人。主干回归覆盖恢复与实时状态更新交错的情况。这是终端的会话状态修复。遇到程序中断时，文件是否已更改仍需检查工作区。",
        "source": "https://github.com/openai/codex/pull/64236",
        "meta": [
          "TUI / 恢复与重放",
          "保留新任务状态",
          "主干已合入"
        ]
      },
      {
        "category": "数据库内核 / Top-N 聚合落盘",
        "level": "NOV 27 MAIN · 00:27 北京时间",
        "title": "DuckDB 可在内存紧张时将 Top-N 聚合状态落盘",
        "summary": "给带 n 的 min/max 和 arg_min/arg_max 增加状态导出及恢复，允许哈希聚合把堆移至临时存储。上期是筛选 GROUP BY 输入，这次针对聚合状态本身。",
        "why": "适合在内存上限下做大表分组的人。作者报告 1 亿行、32 线程的 h2o q08，在 1 GB memory_limit 下完成，原主干在 2 GB 下仍 OOM。该值是配置上限，不是整进程内存。需开发构建与可写临时空间。非常量 n 沿用原路径。",
        "source": "https://github.com/duckdb/duckdb/pull/29335",
        "meta": [
          "CPU / 可写临时空间",
          "1 亿行 / 32 线程",
          "只对支持导出的状态生效"
        ]
      },
      {
        "category": "浏览器游戏 / 寻物与记忆",
        "level": "趣味发现 / 11 月 27 日发布",
        "title": "Hidden Rush 在房间里玩找东西和找不同",
        "summary": "在手工布置的房间里按清单找物，也可切到记忆模式，猜刚才少了什么。腾出 5–10 分钟选一个房间就能玩。",
        "why": "作者页提供免费在线入口，无广告、无需注册。作者推荐手机触控，桌面兼容性与离线支持未验证，源码授权未确认。",
        "source": "https://hiddenrushdev.itch.io/hidden-rush",
        "meta": [
          "北京时间 03:56 发布",
          "手机触控优先",
          "6 个场景"
        ],
        "playUrl": "https://hiddenrushdev.itch.io/hidden-rush",
        "playLabel": "在线玩",
        "sourceLabel": "作者页面"
      },
      {
        "category": "浏览器游戏 / 城市路网调度",
        "level": "趣味发现 / 非今日发布",
        "title": "ConnectMe 给同色住宅和商店画路",
        "summary": "每轮之间画路和布置环岛，发车后看排队情况。城市每轮会长大，建议玩 10–15 分钟看看能撑几轮。",
        "why": "网页免费，作者页未见开始前的账号要求。电脑用鼠标画路，手机单指画、双指平移缩放。另供 Android APK，无广告或内购，离线支持和源码授权未确认。",
        "source": "https://faaraan72.itch.io/connectme",
        "meta": [
          "11 月 22 日发布",
          "桌面 / 手机",
          "可查看 Android APK"
        ],
        "playUrl": "https://faaraan72.itch.io/connectme",
        "playLabel": "在线玩或查看官方下载",
        "sourceLabel": "作者页面"
      },
      {
        "category": "本地游戏 / 方块消行与建造",
        "level": "趣味发现 / 非今日发布",
        "title": "LEMVYS 把消行奖励拿去建城堡",
        "summary": "拖方块填满整行。卡住时可选替换、锤子或撤销，关卡之间用奖励建城堡。建议留 10 分钟试几关。",
        "why": "Windows x64 本地版约 45 MB，鼠标拖放，键盘可暂停和全屏。作者页标价 2.99 美元起，下载需要联网。页面说明为葡萄牙语，游戏语种、购买账号要求、运行时离线行为与源码授权未确认。",
        "source": "https://emvys-games.itch.io/lemvys-pc-edition",
        "meta": [
          "11 月 26 日发布",
          "Windows x64 / 鼠标",
          "2.99 美元起"
        ],
        "playUrl": "https://emvys-games.itch.io/lemvys-pc-edition",
        "playLabel": "查看官方购买与下载",
        "sourceLabel": "作者页面"
      }
    ],
    "deepDive": {
      "title": "把 Gowin DSP 的文档预期变成实板回归",
      "text": "Apycula 给同一个位流编入多组自主检查，用参考逻辑或厂商文档给出期望值，然后在 CI 接入的真实板上运行。动态 CASISEL 先被记录为失败用例，修正后进入日常 DSP 批次。这样可在打包、综合或布局布线工具变化后发现功能回退。建议固定工具版本和板型，先重跑有明确期望的最小 DSP 用例，再换一块板复核，记录可重复性。功能通过与时序收敛需要分别测量。",
      "source": "https://github.com/YosysHQ/apicula/pull/667"
    },
    "noise": "判断：Ming-Image 0.2 的文生图榜单名次容易被当成一键输出可编辑设计文件的证据。生成的文字、颜色和排版可以先做草稿验收，后续拆图层或生成 UI 代码还要单独验证相应工作流。"
  },
  {
    "date": "2026-11-26",
    "label": "NOV 26",
    "pulse": "视频生成工具今天同时改善了控制和可诊断性。LTX-2.5 可把关键帧用作解码条件，RelayVSR 避免重复计算，还能指出哪里内存不足。另有 Nemotron 生图权重、FLUX.1 Fill 画布修复，以及 3 项趣味发现。",
    "metrics": [
      {
        "value": "12",
        "label": "今日条目"
      },
      {
        "value": "8",
        "label": "本地可部署"
      },
      {
        "value": "1",
        "label": "具身进展"
      },
      {
        "value": "1",
        "label": "FPGA / EDA"
      }
    ],
    "items": [
      {
        "category": "图像生成 / 自回归视觉 token",
        "level": "NOV 26 · 已核验权重与参考配置",
        "title": "NVIDIA 开放 Nemotron-Labs-Image 的权重与图像解码器",
        "summary": "模型逐步生成离散视觉 token，再由随附解码器还原像素。生成器总计 30B 参数，每 token 激活约 3B。",
        "why": "适合研究自回归文生图的开发者。官方验证配置是 Linux、CUDA 13.0、BF16、vLLM 与 4 张 H100 80GB，仅代表参考配置。此次开放光栅生图组件与推理代码，完整 VisualCreation 框架与 VisionCode 尚待发布。模型采用 NVIDIA 非商业研究与评估许可。",
        "source": "https://huggingface.co/nvidia/Nemotron-Labs-Image-30B-A3B",
        "meta": [
          "30B 总参数 / 3B 激活",
          "BF16 / 4× H100 80GB 参考配置",
          "非商业研究与评估"
        ],
        "playUrl": "https://arxiv.org/abs/2611.31358",
        "playLabel": "查看技术报告"
      },
      {
        "category": "视频生成 / 关键帧解码",
        "level": "NOV 26 MAIN · 06:43 北京时间",
        "title": "Diffusers 的 LTX-2.5 扩散解码器支持关键帧",
        "summary": "解码时可传入已知帧位置的一帧 latent。其他视频位置会关注最近的关键帧，缺少关键帧时沿用原来的解码路径。",
        "why": "适合做有参考关键帧的生成或长视频接续。需合入补丁的 Diffusers 和带类型嵌入的 LTX-2.5 解码权重。作者用 GB200 和真实权重做对照，BF16 样本 49 帧解码由 0.51 秒增至 1.21 秒，峰值显存相近。该数字只覆盖解码，权重使用 LTX-2.x 社区许可。",
        "source": "https://github.com/huggingface/diffusers/pull/15244",
        "meta": [
          "GB200 / BF16 对照",
          "关键帧 latent / 解码器",
          "LTX-2.x 社区许可"
        ],
        "playUrl": "https://huggingface.co/Lightricks/LTX-2.5-Diffusers",
        "playLabel": "查看解码权重"
      },
      {
        "category": "图像修复 / 画布局部重绘",
        "level": "NOV 26 MAIN · 08:57 北京时间",
        "title": "InvokeAI 画布可用 FLUX.1 Fill 局部重绘和外扩",
        "summary": "更新将画布二值遮罩接入 Fill 条件，并将生成结果贴回画布。空画布仍会提示需先提供可编辑图像。",
        "why": "适合在本机擦除、替换或外扩图像的人。作者用 RTX 4090、BF16 Fill 和 T5 跑过重绘及 1536×1024 外扩，GPU 验证早于最后一轮修订。新增图测试覆盖灰度遮罩转换。尚未覆盖 ControlNet 等组合，FLUX.1 Fill dev 权重为非商业许可。",
        "source": "https://github.com/invoke-ai/InvokeAI/pull/10381",
        "meta": [
          "RTX 4090 / BF16",
          "遮罩重绘 / 外扩",
          "主干已合入"
        ],
        "playUrl": "https://huggingface.co/black-forest-labs/FLUX.1-Fill-dev",
        "playLabel": "查看 Fill 权重"
      },
      {
        "category": "超分辨率 / RelayVSR 视频",
        "level": "NOV 25 MAIN · 非今日发布",
        "title": "stable-diffusion.cpp 修复 RelayVSR 分段重复计算",
        "summary": "把注意力 K/V 缓存输出留在生成它们的 Transformer 分段。DGL 在 DiT 或 VAE 遇到设备容量问题时会返回具体错误。",
        "why": "适合本地批量做超分或调试设备内存预算的人。需要带补丁的主干构建与匹配权重。错误在信息齐全时包含设备、出错分段及所需和可用内存。该 PR 未给出端到端提速或最低显存，代码 MIT。",
        "source": "https://github.com/leejet/stable-diffusion.cpp/pull/2419",
        "meta": [
          "11 月 25 日 22:11 合入",
          "RelayVSR K/V 缓存",
          "DGL 报告 OOM"
        ]
      },
      {
        "category": "视频生成 / 主存权重流式卸载",
        "level": "NOV 24 GUIDE · 非今日发布",
        "title": "Cosmos 3 Nano 给出 12 GB 显卡的本地实测",
        "summary": "NVIDIA 发布可复现的 Diffusers 教程。权重放在主存，计算时通过 PCIe 传送，按去噪阶段使用混合精度。",
        "why": "适合能容忍批处理耗时的本地视频实验者。RTX 5070 12 GB、约 128 GB 主存的测试中，189 帧 720p 文生视频采用 FP8 分支约耗 37 分钟，峰值 9.16 GiB，不含加载和编码。可从 240p 开始。模型卡标注 Open Model Weight License 1.1。",
        "source": "https://developer.nvidia.com/blog/how-to-run-nvidia-cosmos-3-on-local-ai-devices-using-hugging-face-diffusers/",
        "meta": [
          "RTX 5070 12 GB / 约 128 GB 主存",
          "720p / 189 帧 / 35 步",
          "FP8 混合精度 / 注意力 BF16"
        ],
        "playUrl": "https://huggingface.co/nvidia/Cosmos3-Nano",
        "playLabel": "查看模型卡"
      },
      {
        "category": "FPGA / SystemVerilog DPI 仿真",
        "level": "NOV 25 MAIN · 非今日发布",
        "title": "Verilator 支持 DPI 函数返回宽向量和四态向量",
        "summary": "对宽于 32 位的二态向量及部分四态向量，Verilator 改为发出 NONSTD 警告。允许该扩展时，生成的 C 接口通过首个输出参数交付结果。",
        "why": "适合对接已有 C/C++ 模型或仿真工具的 RTL 开发者。需要含此改动的 Verilator，在主机上核对生成的 DPI 签名和用例。导入和导出都覆盖，未打包结构体仍报错。此为仿真器扩展，无器件时序或资源数据。",
        "source": "https://github.com/verilator/verilator/pull/9352",
        "meta": [
          "11 月 25 日 21:52 合入",
          "导入及导出 / 非标准扩展",
          "主机仿真 / 无需板卡"
        ]
      },
      {
        "category": "具身智能 / 神经动力学仿真",
        "level": "NOV 26 MAIN · 05:29 北京时间",
        "title": "Isaac Lab 让 NeRD 在缺少 Triton 时回退到 eager",
        "summary": "训练和 Newton 仿真预设会根据 Triton 的可用性选择是否编译，避免缺少编译依赖时启动即失败。改动也回移到 release/3.1.0 分支。",
        "why": "适合在 CUDA 主机试验学习动力学的人。作者在 Linux 模拟 Triton 缺失，验证了 Franka 触达训练、Franka 和 Allegro 两项仿真各 60 步，未在 Windows 实机复验。代码和回归公开，未发布新权重、传感器数据或实体机器人结果，无最低显存或硬件成本数据。",
        "source": "https://github.com/isaac-sim/IsaacLab/pull/9225",
        "meta": [
          "Franka / Allegro 仿真",
          "CUDA eager 回退",
          "验证于 Linux / 未验证 Windows"
        ],
        "playUrl": "https://github.com/isaac-sim/IsaacLab/pull/9224",
        "playLabel": "查看 NeRD 说明"
      },
      {
        "category": "Agent 框架 / HTTP 客户端",
        "level": "NOV 26 RELEASE · 05:41 北京时间",
        "title": "ChatAnthropic 可以接入自定义 HTTP 或 SDK 客户端",
        "summary": "langchain-anthropic 1.7.13 支持注入传输层或完整的同步、异步 SDK 客户端，可复用自定义认证及企业连接配置。",
        "why": "适合维护 Python Agent 接入层的开发者。自定义 HTTP 客户端仍沿用模型设置。注入完整 SDK 客户端时，其连接设置优先，模型层的连接参数及 LangSmith 网关头不会代为添加。用匹配 SDK 的客户端测试同步和异步路径，并核对超时、重试与日志。模型调用仍依赖所配置服务。",
        "source": "https://github.com/langchain-ai/langchain/releases/tag/langchain-anthropic%3D%3D1.7.13",
        "meta": [
          "1.7.13 正式版",
          "Python / 同步与异步",
          "传输或完整 SDK 客户端"
        ],
        "playUrl": "https://github.com/langchain-ai/langchain/pull/42101",
        "playLabel": "查看配置差异"
      },
      {
        "category": "数据库内核 / Top-N 聚合",
        "level": "NOV 25 MAIN · 非今日发布",
        "title": "DuckDB 可提前过滤部分分组聚合的 Top-N 输入",
        "summary": "优化器在排序前缀由分组键构成时，为候选键建立保守界限，提前跳过无法进入结果的组。最终 Top-N 仍负责选出结果。",
        "why": "适合按日期、类别等分组键取小批结果的分析开发者。用含补丁的 DuckDB 主干在 CPU 上对比 EXPLAIN ANALYZE。当前规则仅覆盖符合条件的小 LIMIT 与简单分组，聚合值主导的排序一般无法获益。未给出可推广的加速倍率。",
        "source": "https://github.com/duckdb/duckdb/pull/28809",
        "meta": [
          "11 月 25 日 23:54 合入",
          "排序前缀 / 分组键",
          "CPU / 主干"
        ]
      },
      {
        "category": "本地游戏 / 磁力回收",
        "level": "趣味发现 / 非今日发布",
        "title": "Super Scrapbot 吸废料攒零件开门",
        "summary": "操控一台小磁力机器人，把零零碎碎的废料吸到回收机，换钱开门和解锁工具。建议留 10–15 分钟摸清回收流程。",
        "why": "作者页提供免费的 Windows 原型 ZIP，约 465 MB，11 月 25 日深夜更新。下载需联网，输入方式、游玩时是否联网及源码授权未确认。",
        "source": "https://hayes2d.itch.io/superscrapbot/devlog/1806188/a-quick-post-launch-polish",
        "meta": [
          "Windows / 465 MB",
          "可下载原型",
          "低多边形 3D"
        ],
        "playUrl": "https://hayes2d.itch.io/superscrapbot",
        "playLabel": "查看官方下载",
        "sourceLabel": "作者更新日志"
      },
      {
        "category": "浏览器游戏 / 地铁经营桌游",
        "level": "趣味发现 / 11 月 26 日发布",
        "title": "The Last Line 在地铁网里经营车站",
        "summary": "在地图上接管车站、建工坊、升级隧道，并与中立阵营交易。网页可对战 AI，卡住就点问号查看当前规则。先留 15–25 分钟体验。",
        "why": "作者提供免费的联网浏览器试玩入口。建议桌面鼠标，手机触控、离线、账号要求和源码授权未确认。实体桌游信息另见作者页。",
        "source": "https://thelastlineboardgame.itch.io/thelastline",
        "meta": [
          "北京时间 03:27 发布",
          "网页 / AI 对手",
          "建议桌面"
        ],
        "playUrl": "https://thelastlineboardgame.itch.io/thelastline",
        "playLabel": "在线玩",
        "sourceLabel": "作者页面"
      },
      {
        "category": "浏览器游戏 / 节奏三消",
        "level": "趣味发现 / 非今日发布",
        "title": "Mixtape 90 边换磁带边玩三消",
        "summary": "棋盘随着音乐和灯光律动，换磁带就会换一整套曲风。建议戴耳机玩 5 分钟，挑一面喜欢的磁带。",
        "why": "11 月 25 日发布。作者页支持免费联网开玩，建议桌面鼠标，手机、离线和源码授权未确认。作者另有音乐服务推广，页面未显示玩游戏需要开通该服务。",
        "source": "https://mauriciopazp.itch.io/mixtape-90",
        "meta": [
          "11 月 25 日发布",
          "网页 / 建议桌面",
          "免费开玩"
        ],
        "playUrl": "https://mauriciopazp.itch.io/mixtape-90",
        "playLabel": "在线玩",
        "sourceLabel": "作者页面"
      }
    ],
    "deepDive": {
      "title": "用相同视频 latent 验证关键帧解码值不值得",
      "text": "LTX-2.5 把带类型标记的单帧 latent 加到解码器。每个视频位置可关注最近的关键帧，提供额外的外观约束。作者用真实权重对齐了参考实现的输出，在 GB200 的两个 BF16 样本中，关键帧解码的耗时约为普通路径的两倍，显存峰值接近。这个对照衡量实现一致性，未量化关键帧带来的画质改善。可以固定输入 latent、噪声和输出帧数，比较不加关键帧、两帧参考、分块解码三种结果，分别记录接缝、纹理漂移、耗时和峰值显存。",
      "source": "https://github.com/huggingface/diffusers/pull/15244"
    },
    "noise": "判断：把 Cosmos 3 Nano 的 12 GB 显卡实测解读为普通 PC 能快速生成 720p 会高估实用性。公开案例还用了约 128 GB 主存，单个 189 帧样本花了约 37 分钟，且计时未包含加载和编码。"
  },
  {
    "date": "2026-11-25",
    "label": "NOV 25",
    "pulse": "这期最值得试的是能自己读回海报文字并修订的 SenseNova U1.6。硬件和机器人方向也有可复核的数据，Apycula 补了 Gowin DSP 时序，LeRobot 把关节单位和标定换算抽成了通用步骤。共收录 8 条技术更新与 3 项趣味发现。",
    "metrics": [
      {
        "value": "11",
        "label": "今日条目"
      },
      {
        "value": "8",
        "label": "本地可部署"
      },
      {
        "value": "1",
        "label": "具身进展"
      },
      {
        "value": "1",
        "label": "FPGA / EDA"
      }
    ],
    "items": [
      {
        "category": "图像生成 / 文字自审与修订",
        "level": "NOV 24 RELEASE · 非今日发布",
        "title": "SenseNova U1.6 开放权重，可回读海报文字再修订",
        "summary": "同一模型可以先生图，再对照提示词写出批注，结合初稿生成修订版。官方还提供 4 步和 8 步 LoRA，以及 ComfyUI 工作流。",
        "why": "适合做中英文海报和图文版式。官方 Linux/CUDA 的 BF16 balanced 配置建议 24 GB 显存、64 GB 内存、约 35 GB 磁盘；不是实测最低值。另有 FP8、INT8 ConvRot 和 Q4/Q6/Q8 GGUF，需匹配运行时。量化版公开验证范围以文生图冒烟为主，权重标注 Apache-2.0。",
        "source": "https://github.com/OpenSenseNova/SenseNova-U1/blob/main/docs/u1.6_model.md",
        "meta": [
          "Linux / CUDA",
          "官方建议 24 GB VRAM / 64 GB RAM",
          "Apache-2.0 / BF16 与量化"
        ],
        "playUrl": "https://huggingface.co/sensenova/SenseNova-U1.6-8B-MoT",
        "playLabel": "查看权重与许可"
      },
      {
        "category": "图像与视频 / 扩散注意力",
        "level": "NOV 24 MAIN · 非今日发布",
        "title": "Diffusers 减少 RoPE 对 Q/K 的 FP32 临时复制",
        "summary": "实数 RoPE 路径借助 FP32 三角表自动提升运算精度，省掉输入张量的显式转换和临时副本。",
        "why": "适合直接用 Diffusers 主干的本地推理开发者。作者用随机权重构建同形状 BF16 流程，RTX 5090 上 CogVideoX-5B 的 49 帧样本从 38.53 秒降至 37.90 秒。样本不是画质测试，也没有给出峰值显存降幅。代码 Apache-2.0，需支持模型的 PyTorch 后端。",
        "source": "https://github.com/huggingface/diffusers/pull/15215",
        "meta": [
          "11 月 24 日 11:54 合入",
          "RTX 5090 / Radeon AI PRO R9700",
          "BF16 / 主干"
        ]
      },
      {
        "category": "图像生成 / 本地 SDAPI 兼容",
        "level": "NOV 24 MAIN · 非今日发布",
        "title": "stable-diffusion.cpp 让 A1111 客户端能启动并取消出图",
        "summary": "补齐部分客户端启动时请求的元数据接口，并为正在运行的 SDAPI 生成增加取消入口。",
        "why": "适合保留现有客户端、把生成服务换成本地 C/C++ 后端的用户。作者在 Windows、Vulkan 和 RX 7800 XT 上验证取消第一项后，第二项可继续。部分元数据为空，写选项会返回成功但不应用，取消的生成返回错误而没有半成品。代码 MIT，需匹配模型文件和含补丁的服务端。",
        "source": "https://github.com/leejet/stable-diffusion.cpp/pull/2349",
        "meta": [
          "11 月 24 日 22:24 合入",
          "Windows / Vulkan / RX 7800 XT",
          "MIT / 部分 SDAPI 兼容"
        ]
      },
      {
        "category": "FPGA / Gowin DSP 时序",
        "level": "NOV 24 MAIN · 非今日发布",
        "title": "Apycula 为 GW5A 芯片数据库导出 DSP 时序",
        "summary": "从厂商旧格式记录补出六类 DSP 时序数据，并修正 C2/I1 的记录选择，为 nextpnr 提供数据。",
        "why": "作者用 Gowin IDE 1.9.10.03 导出 SDF，对照 GW5A-25A、GW5AT-60B 和 GW5AST-138C。各配置检查的 25 条时序弧均未偏差超过 1 ps，三款器件的 DSP 记录字节相同，证据不能当作独立硬件实测。可用 PR 的七个 DSP 用例复核，nextpnr 消费端仍需跟踪。",
        "source": "https://github.com/YosysHQ/apicula/pull/654",
        "meta": [
          "11 月 24 日 22:50 合入",
          "25 条时序弧 / 厂商 SDF",
          "未给出上板 Fmax 或资源变化"
        ],
        "playUrl": "https://github.com/YosysHQ/nextpnr/issues/1906",
        "playLabel": "查看 nextpnr 跟进"
      },
      {
        "category": "具身智能 / 关节标定",
        "level": "NOV 25 MAIN · 01:20 北京时间",
        "title": "LeRobot 把关节单位和标定换算做成可复用步骤",
        "summary": "处理器对所选状态与动作维度应用比例和偏移，可逆向映射，并同步转换数据集统计。负比例可处理反向轴。",
        "why": "适合把训练策略接到 SO-100/101 或双臂 YAM 的开发者。作者报告 567 项处理器测试通过，并用双臂 YAM 检查点验证单位换算，还对齐了原 SO-100/101 标定。公开的是 Python 处理代码与测试，无新增数据或权重。此 PR 无新传感器、专用算力或实体成功率数据。",
        "source": "https://github.com/huggingface/lerobot/pull/5480",
        "meta": [
          "弧度与角度 / 夹爪范围",
          "统计量随坐标变换",
          "软件验证 / 无新增实机证据"
        ]
      },
      {
        "category": "本地 LLM 推理 / Adreno OpenCL",
        "level": "NOV 25 MAIN · 08:42 北京时间",
        "title": "llama.cpp 增加 Adreno 的量化 MoE OpenCL 内核",
        "summary": "为多个 Q4/Q5/Q6 格式和 MXFP4 增加基于协作矩阵扩展的专家矩阵计算。相较前一期按体积量化，这是推理后端的变更。",
        "why": "适合有兼容 Adreno 驱动和 OpenCL 构建环境的开发者。需选匹配格式的 MoE 权重，并确认新内核被选择。该提交未给出手机端的 tokens/s、内存或功耗对照。代码 MIT，模型授权独立。",
        "source": "https://github.com/ggml-org/llama.cpp/commit/e6443bd7e",
        "meta": [
          "Adreno / OpenCL",
          "Q4_0、Q4_K、Q5_K、Q6_K、MXFP4 等",
          "主干 / 需兼容驱动"
        ]
      },
      {
        "category": "Python 工具链 / 锁文件校验",
        "level": "NOV 25 RELEASE · 05:15 北京时间",
        "title": "uv 0.13.10 检查已锁版本是否满足依赖声明",
        "summary": "uv 会检查 uv.lock 中锁定的包版本是否匹配依赖要求，并在拒绝使用锁文件时补充原因。",
        "why": "适合维护多平台 Python 项目和 CI 的开发者。可先用新版本复跑现有的锁文件检查，判断是否有此前未报出的不一致。正式发行包覆盖 Windows、macOS、Linux，官方项目采用 MIT 或 Apache-2.0。",
        "source": "https://github.com/astral-sh/uv/releases/tag/0.13.10",
        "meta": [
          "0.13.10 稳定版",
          "Windows / macOS / Linux",
          "CI / 锁定依赖"
        ]
      },
      {
        "category": "数据库内核 / 查询剖析",
        "level": "NOV 24 MAIN · 非今日发布",
        "title": "DuckDB 可输出上一条已完成查询的剖析报告",
        "summary": "v2 C API 与 C++ API 能直接取得引擎渲染后的报告，包括 JSON、文本和 Graphviz 等格式。",
        "why": "适合维护数据库客户端和剖析界面的人，可以复用引擎渲染，在嵌入式 CPU 构建中验证。需启用剖析，连接有活跃查询时调用会返回资源占用错误。新增接口标为 unstable，适合用开发版评估。",
        "source": "https://github.com/duckdb/duckdb/pull/29292",
        "meta": [
          "11 月 24 日 23:44 合入",
          "C v2 / C++",
          "引擎内置格式 / unstable"
        ]
      },
      {
        "category": "浏览器游戏 / 连锁布阵",
        "level": "趣味发现 / 非今日发布",
        "title": "One-Shot Domino 一次拉杆引爆整条连锁",
        "summary": "先用鼠标摆好盘子、水桶和机关，再拉一次杆。看第一只老鼠碰到机关后，连锁能不能挡住剩下的队伍。建议花 5–10 分钟试第一张图。",
        "why": "作者提供免费网页入口，桌面用鼠标和快捷键，发布帖说明无需注册。排行榜需联网，Windows 下载是有限试玩版，作者页未说明其全程离线表现。手机及源码许可未确认。",
        "source": "https://mouseholegames.itch.io/one-shot-domino",
        "meta": [
          "11 月 23 日发布",
          "桌面浏览器 / 鼠标",
          "作者提供 Windows 试玩版"
        ],
        "playUrl": "https://mouseholegames.itch.io/one-shot-domino",
        "playLabel": "在线玩或查看试玩版",
        "sourceLabel": "作者页面"
      },
      {
        "category": "浏览器游戏 / 触屏三消",
        "level": "趣味发现 / 非今日发布",
        "title": "Kitty Krush 给猫咪清出一条屋顶路",
        "summary": "拖动或连点两只相邻的猫凑出三连。第二个屋顶可以试激光指针会清掉哪些格子，建议玩 5 分钟。",
        "why": "电脑鼠标、手机触控均有官方说明。网页前两关免费，页面未见开玩前的登录要求。第三关及电脑离线版属于 3 美元起的支持版。源码许可未确认。",
        "source": "https://atlasforgegames.itch.io/kitty-krush-rooftop-puzzles",
        "meta": [
          "11 月 22 日发布",
          "桌面 / 手机",
          "前两关免费"
        ],
        "playUrl": "https://atlasforgegames.itch.io/kitty-krush-rooftop-puzzles",
        "playLabel": "在线玩",
        "sourceLabel": "作者页面"
      },
      {
        "category": "浏览器游戏 / 俯视角地牢探索",
        "level": "趣味发现 / 非今日发布",
        "title": "Alura Quest 靠谜语和墙上的线索找路",
        "summary": "居民给谜语，捡到的道具也不附说明。自己试着撞墙、检查雕像、探索洞穴。试玩版包含三座地牢，建议先留 10–20 分钟。",
        "why": "官方网页可启动免费试玩，页面未见开玩前的账号要求。建议桌面键鼠，手机、离线支持和源码授权未确认。页面有近期更新时间，未找到与该时间对应的改动说明。",
        "source": "https://danyl4o.itch.io/alura-quest",
        "meta": [
          "11 月 7 日发布完整试玩版",
          "浏览器 / 建议键鼠",
          "开发中"
        ],
        "playUrl": "https://danyl4o.itch.io/alura-quest",
        "playLabel": "在线试玩",
        "sourceLabel": "作者页面"
      }
    ],
    "deepDive": {
      "title": "让生成模型读回海报，再检查它改对了什么",
      "text": "SenseNova U1.6 让同一套权重按提示词生成初稿、回读并写出问题，再用初稿和批注生成修订版。作者在 UltraTextBench 的密集信息图子任务报告了相对单轮约 7% 的平均提升。训练和评估主要针对信息图，修订也会增加执行步骤，复杂布局或多参考图仍需验证。复现时可以固定同一批中英混排短句，用原始 BF16 权重成对跑单轮和自审，记录错字数、排版偏移与总耗时，单独检查原本正确的文字是否被改坏。",
      "source": "https://github.com/OpenSenseNova/SenseNova-U1"
    },
    "noise": "判断：不要把基准中的平均提升直接当作任意海报的校对通过率。自审可能漏字，也可能改动已经正确的标题或版式，交稿前仍要回读原文。"
  },
  {
    "date": "2026-11-24",
    "label": "NOV 24",
    "pulse": "本地工具今天给了三种更细的控制：InvokeAI 可在放大细化时应用 LoRA，ComfyUI 可加载两档低位宽权重，stable-diffusion.cpp 可在任务间歇让出内存。另有 Yosys 断言作用域修复和 Isaac Lab 吸具仿真。收录 8 条技术更新与 3 项趣味发现。",
    "metrics": [
      {
        "value": "11",
        "label": "今日条目"
      },
      {
        "value": "8",
        "label": "本地可部署"
      },
      {
        "value": "1",
        "label": "具身进展"
      },
      {
        "value": "1",
        "label": "FPGA / EDA"
      }
    ],
    "items": [
      {
        "category": "超分辨率 / MOSS-Image 细化",
        "level": "NOV 24 MAIN · 09:30 北京时间",
        "title": "InvokeAI 的 MOSS-Image 放大细化可应用 LoRA",
        "summary": "11 月 16 日报道的是放大组件接入 MOSS-Image。今天补上了细化阶段的 LoRA 路由。图像放大后，细化时可以带上所选的兼容 LoRA。",
        "why": "适合放大后仍想维持纹理或画风的用户。作者在 Windows 上报告了可见差异，未给出峰值显存或画质对照。需要含该提交的 InvokeAI、MOSS-Image 和匹配的 LoRA。SFT 原始权重为 Apache-2.0，第三方 LoRA 授权另查。",
        "source": "https://github.com/invoke-ai/InvokeAI/pull/10300",
        "meta": [
          "Windows 作者验证",
          "LoRA 作用于 Transformer",
          "主干已合入"
        ],
        "playUrl": "https://huggingface.co/OpenMOSS-Team/MOSS-Image-SFT",
        "playLabel": "查看模型卡"
      },
      {
        "category": "图像生成 / 权重量化",
        "level": "NOV 24 MAIN · 04:21 北京时间",
        "title": "ComfyUI 可识别 W3A8 和 W5A8 检查点",
        "summary": "主干接入 3 位与 5 位打包权重布局，计算共享 INT8 矩阵乘法路径。",
        "why": "适合已经拿到对应格式模型文件、想在同一工作流里比较内存和画质的用户。需含该提交的 ComfyUI 和 comfy-kitchen 0.2.42 或兼容版本。优先核对显卡后端与实际加载日志。权重位宽只适用于相关张量，PR 未提供端到端显存、速度或画质结论，模型许可按所用文件查。",
        "source": "https://github.com/Comfy-Org/ComfyUI/pull/17938",
        "meta": [
          "3/5 位权重 / 8 位激活",
          "需匹配检查点",
          "主干已合入"
        ],
        "playUrl": "https://github.com/Comfy-Org/comfy-kitchen/releases/tag/v0.2.42",
        "playLabel": "查看底层依赖"
      },
      {
        "category": "图像与视频 / 扩散脚本工作流",
        "level": "NOV 24 MAIN · 01:17 北京时间",
        "title": "stable-diffusion.cpp 可在服务空闲时释放模型权重",
        "summary": "接续上一期的 DGL 工作流，服务端现在可分别设置 GPU 暂存副本和整套已缓存权重的空闲期限。前者保留主存副本，后者可同时释放 RAM 与 VRAM。",
        "why": "适合和其他任务共用 GPU、隔一段时间才出一张图的自托管用户。两个选项默认关闭，有排队任务时延后释放。需带该提交的服务端构建与本地模型文件。回收后首次请求要重新传输或加载，当前没有统一的延迟或内存数据。代码 MIT。",
        "source": "https://github.com/leejet/stable-diffusion.cpp/pull/2406",
        "meta": [
          "RAM / VRAM 分别管理",
          "空闲策略默认关闭",
          "MIT / 主干"
        ]
      },
      {
        "category": "视频增强 / 去闪烁",
        "level": "NOV 24 MAIN · 06:36 北京时间",
        "title": "ComfyUI 修复 Apple MPS 上的 Video Deflicker",
        "summary": "光流重采样先把坐标限制到图像边界，再以零填充执行双线性采样，避开 MPS 不支持的边界填充模式。最终补丁对所有设备使用同一写法。",
        "why": "适合已经在 Apple Silicon 上跑视频修复的用户，需带补丁的 ComfyUI 和支持 MPS 的 PyTorch。昨天报道的是 Wan 2.2 VAE 分条编码，这次修的是后处理节点。PR 的早期独立 MPS 测试在 Windows CPU 上跳过，未见广泛实机数据。",
        "source": "https://github.com/Comfy-Org/ComfyUI/pull/17940",
        "meta": [
          "macOS / Apple MPS",
          "光流双线性采样",
          "主干已合入"
        ]
      },
      {
        "category": "FPGA / SystemVerilog 形式验证",
        "level": "NOV 24 MAIN · 09:04 北京时间",
        "title": "Yosys 给 generate 循环内的具名断言添加作用域",
        "summary": "原生 Verilog 前端展开循环时，以每个生成块的作用域限定断言名，避免不同迭代生成同名断言单元。",
        "why": "适合用开源前端处理参数化断言的 RTL 工程师。作者增加回归，检查循环能生成四个独立单元。用包含补丁的 Yosys 构建即可跑回归，不需要板卡。此项是器件无关的前端行为，PR 无时序或资源数据。",
        "source": "https://github.com/YosysHQ/yosys/pull/6445",
        "meta": [
          "Yosys 原生前端",
          "generate / assert",
          "器件无关"
        ]
      },
      {
        "category": "具身智能 / 传送带与吸具仿真",
        "level": "NOV 24 MAIN · 07:27 北京时间",
        "title": "Isaac Lab 增加传送带和吸盘教程",
        "summary": "独立脚本用程序生成的传送带移动单个包裹，控制运动学吸具完成吸附、提起、释放，另加了可自动退出的无界面冒烟用例。",
        "why": "适合搭建工件搬运仿真的开发者。需配套 Isaac Lab 开发环境，官方无界面测试配置为 Newton MJWarp。代码和场景脚本公开，示例用程序控制，无独立策略权重、训练数据或传感器输入。未提供实体机器人验证、硬件预算或最低显存。",
        "source": "https://github.com/isaac-sim/IsaacLab/commit/2d74247b4",
        "meta": [
          "Newton MJWarp",
          "运动学吸具 / 仿真",
          "公开教程与冒烟用例"
        ]
      },
      {
        "category": "本地 LLM 推理 / GGUF 量化",
        "level": "NOV 24 MAIN · 01:06 北京时间",
        "title": "llama.cpp 可以按目标文件大小分配量化位宽",
        "summary": "llama-quantize 采样比较多种格式的逐张量重建误差，再为各个张量选格式，以接近指定文件体积或平均位宽。",
        "why": "适合给 PC 或手机制作本地 GGUF 的开发者。需新构建、原始模型与含激活统计的新版 imatrix，工具和模型授权分别查。作者报告首次制备耗时约为常规量化的 5–10 倍，可复用中间状态。同体积下测试有改善也有退步，设备内存仍需考虑 KV 缓存。",
        "source": "https://github.com/ggml-org/llama.cpp/pull/15550",
        "meta": [
          "目标体积 / 平均位宽",
          "新版 imatrix",
          "MIT / 主干"
        ]
      },
      {
        "category": "数据库内核 / SQL 语法扩展",
        "level": "NOV 24 MAIN · 00:43 北京时间",
        "title": "DuckDB 可列出当前语法扩展的改动",
        "summary": "新表函数逐项列出扩展名、应用顺序、规则和定义，并标记依赖函数代码、无法仅用文本定义重建的项。",
        "why": "适合做 SQL 编辑器、补全器或外部解析器的开发者。用含补丁的 DuckDB 开发构建和已加载的语法扩展检查结果，常规 CPU 就能验证接口。函数给客户端提供元数据，自带解析器仍需处理依赖代码的规则。",
        "source": "https://github.com/duckdb/duckdb/pull/29235",
        "meta": [
          "SQL 编辑器 / 解析器",
          "可检查规则应用顺序",
          "主干已合入"
        ]
      },
      {
        "category": "浏览器游戏 / 双人英语抢字",
        "level": "趣味发现 / 非今日发布",
        "title": "TileGrab 同时抢字母拼单词",
        "summary": "两个人从同一组字母里选牌，越早锁定英语单词越容易抢到想要的字母。建议先花 5–10 分钟打电脑练习。",
        "why": "桌面可鼠标拖放或用键盘，手机建议横屏触控。网页免费，作者说明基础游玩无需账号。在线对战需联网，可选 Google 登录同步进度，离线功能未核实。源码授权未确认。",
        "source": "https://stevedoyin.itch.io/tilegrab",
        "meta": [
          "11 月 23 日 00:00 发布（北京时间）",
          "电脑 / 手机",
          "英语 / 可选联网对战"
        ],
        "playUrl": "https://stevedoyin.itch.io/tilegrab",
        "playLabel": "在线玩",
        "sourceLabel": "作者页面"
      },
      {
        "category": "浏览器游戏 / 方块消行",
        "level": "趣味发现 / 非今日发布",
        "title": "Bluzzle 拖方块消满行",
        "summary": "把立体方块拖进棋盘，填满整行或整列就会消除。建议先玩 5 分钟，也可试两分钟限时模式。",
        "why": "桌面鼠标或手机触控，网页版免费无广告，页面未见游戏账号要求。官方另供 Android 7.0+ APK，作者说明可离线，免费且含广告。网页进度存在本地，清除站点数据会丢失。游戏源码授权未确认。",
        "source": "https://shmoffee-studios.itch.io/bluzzle",
        "meta": [
          "11 月 23 日发布",
          "网页 / Android",
          "网页进度本地保存"
        ],
        "playUrl": "https://shmoffee-studios.itch.io/bluzzle",
        "playLabel": "在线玩或查看官方下载",
        "sourceLabel": "作者页面"
      },
      {
        "category": "本地游戏 / 像素增量经营",
        "level": "趣味发现 / 11 月 24 日发布",
        "title": "Bonno Sweep 把满院烦恼扫到钟下",
        "summary": "鼠标把小怪扫到钟下，再点击撞钟。攒到的点数可以换大扫帚或请帮手。建议先玩 10 分钟，作者估计通关约 1–2 小时。",
        "why": "官方提供 Windows 本地下载，鼠标操作，有简体中文，免费、无广告、无内购，自动存档。下载需联网，页面未说明登录要求或全程离线表现。源码授权未确认。",
        "source": "https://siappy-jp.itch.io/bonno-sweep",
        "meta": [
          "Windows / 鼠标",
          "简体中文",
          "作者页提供下载"
        ],
        "playUrl": "https://siappy-jp.itch.io/bonno-sweep",
        "playLabel": "查看官方下载",
        "sourceLabel": "作者页面"
      }
    ],
    "deepDive": {
      "title": "给本地扩散服务测一组冷启动和热启动",
      "text": "空闲回收有两层。释放 GPU 暂存后，下次从主存向显卡传输。连主存权重一起卸载后，下次从模型文件重新读取。作者给出了控制选项，尚无跨硬件收益数据。可以固定模型、量化、分辨率和步数，分别执行连续请求和长间隔请求，记下闲置 RAM/VRAM、下一次的出图耗时和峰值显存。如果频繁切换其他 GPU 应用，先试只清理 GPU 副本，再判断是否值得回收主存。",
      "source": "https://github.com/leejet/stable-diffusion.cpp/pull/2406"
    },
    "noise": "判断：把 W3A8 的 3 位直接换算成整套工作流的显存，容易高估节省。激活、编码器、VAE 与工作区也会占用显存，是否走高效算子取决于实际后端。"
  },
  {
    "date": "2026-11-23",
    "label": "NOV 23",
    "pulse": "今天的图像工作流更新分别落在可控、可复现和本地运行。Krea-2 加了深度约束，部分卸载权重可以异步传输，stable-diffusion.cpp 能记录实际执行的扩散脚本。截至北京时间 13:41，收录 7 条技术更新和 3 项趣味发现。",
    "metrics": [
      {
        "value": "10",
        "label": "今日条目"
      },
      {
        "value": "7",
        "label": "本地可部署"
      },
      {
        "value": "0",
        "label": "具身进展"
      },
      {
        "value": "0",
        "label": "FPGA / EDA"
      }
    ],
    "items": [
      {
        "category": "图像生成 / Krea-2 深度控制",
        "level": "NOV 23 MAIN · 12:25 北京时间",
        "title": "InvokeAI 接入 Krea-2 Control LoRA",
        "summary": "可在画布或节点工作流里，将深度图经 VAE 编码后作为生成条件。",
        "why": "适合保留取景与透视结构的用户。作者在 Linux RTX 5090 上用 Krea-2 Turbo NVFP4 生成 880×1184 图像，8 步深度控制样本约 8.8 秒、峰值 13,970 MB。单机样本仅供选型，需匹配基模、VAE 和深度适配器。适配器约 862 MB，模型卡标注 Krea 2 Community License。",
        "source": "https://github.com/invoke-ai/InvokeAI/pull/10332",
        "meta": [
          "RTX 5090 / Linux",
          "Turbo NVFP4 / 8 步",
          "深度 LoRA 862 MB"
        ],
        "playUrl": "https://huggingface.co/Patil/Krea-2-depth-controlnet",
        "playLabel": "查看适配器与授权"
      },
      {
        "category": "图像生成 / CPU 权重异步传输",
        "level": "NOV 23 MAIN · 05:55 北京时间",
        "title": "InvokeAI 可在计算时预传部分卸载的权重",
        "summary": "将主存权重锁页，通过旁路传输流把复制与 GPU 计算重叠。该选项默认关闭。",
        "why": "适合模型只能部分装进显存的 CUDA 或 ROCm 任务。RTX 4090 Windows、ERNIE-Image Turbo BF16、1024²、8 步时，作者测得 20.3→8.7 秒且图像逐位一致。测试刻意把显存缓存限制到 8 GB，主存缓存设为 40 GB。GGUF、SDNQ 和部分 LoRA 补丁路径仍走同步复制。",
        "source": "https://github.com/invoke-ai/InvokeAI/pull/10265",
        "meta": [
          "CUDA / ROCm",
          "锁页主存 / 额外缓冲",
          "测试限制显存缓存为 8 GB"
        ]
      },
      {
        "category": "图像与视频 / 扩散脚本工作流",
        "level": "NOV 22 MAIN · 非今日发布",
        "title": "stable-diffusion.cpp 增加 Diffusion Graph Language",
        "summary": "通过脚本组合模型、条件、采样、张量和媒体操作。CLI 可校验并执行，C API 可接张量和读取结构化结果。",
        "why": "适合嵌入图像、视频或超分工作流的开发者。引擎可复用已载入组件、按 RAM/VRAM 预算安排权重，并在生成信息里记录执行源码。使用含 DGL 的主干构建，依赖所选模型与后端。合入说明未列跨平台端到端性能对照。",
        "source": "https://github.com/leejet/stable-diffusion.cpp/pull/2396",
        "meta": [
          "11 月 22 日 23:42 合入",
          "CLI / C API",
          "记录执行源码"
        ]
      },
      {
        "category": "图像编辑 / VAE 编码复现",
        "level": "NOV 23 MAIN · 02:29 北京时间",
        "title": "InvokeAI 为多条 VAE 路径改用后验均值",
        "summary": "包括 Z-Image、SDXL、Anima 和 Wan 部分路径。编码同一图像时直接取高斯后验的代表值，去掉一次未设种子的抽样。",
        "why": "适合回放图生图或修复流程。作者以小型真实 VAE 验证受影响编码路径的 latent 重复一致，尚未逐模型完成 GPU 端到端生成验证。更新后重跑曾保存的工作流，输出可能与旧版略有差异。",
        "source": "https://github.com/invoke-ai/InvokeAI/pull/10293",
        "meta": [
          "固定输入 / VAE latent",
          "9 条编码路径回归",
          "GPU 整流程待测"
        ]
      },
      {
        "category": "图像修复 / Apple MPS",
        "level": "NOV 23 MAIN · 10:17 北京时间",
        "title": "ComfyUI 修复 Apple MPS 分条 VAE 编码崩溃",
        "summary": "在每条编码之后同步 MPS，保留分条处理以控制内存。",
        "why": "适合在 Apple Silicon 上处理图像扩边的用户。作者用 M4 Pro 48 GB、PyTorch 2.12.1 和 Qwen Image 2.1 重测，两种尺寸的单独编码由 12/12 报错到 0/12，整条扩边流程修复后 3/3 完成。其他芯片、版本和同步带来的耗时尚无测量。",
        "source": "https://github.com/Comfy-Org/ComfyUI/pull/17757",
        "meta": [
          "M4 Pro / 48 GB 样本",
          "Qwen Image 2.1",
          "MPS 端到端 3/3"
        ]
      },
      {
        "category": "图像编辑 / H3 CUDA VAE 编码",
        "level": "NOV 22 MAIN · 非今日发布",
        "title": "stable-diffusion.cpp 减少 H3 VAE 编码的 CUDA 启动开销",
        "summary": "在空间填充阶段合并帧与通道维度，减少按通道逐次启动的内核。",
        "why": "适合笔记本本地 H3-Image 编辑。作者用 Windows RTX 5070 Ti Laptop 12 GB、INT8 扩散、FP16 VAE 和 CPU 卸载测试，初轮参考图编码 19.15→3.04 秒，含启动和保存的总耗时 80.17→62.44 秒。两次输出与基线像素一致。视频、Metal 和 Vulkan 未测。",
        "source": "https://github.com/leejet/stable-diffusion.cpp/pull/2369",
        "meta": [
          "11 月 22 日 22:04 合入",
          "CUDA / 12 GB 笔记本 GPU",
          "初轮整流程约 22% 缩短"
        ]
      },
      {
        "category": "自托管 / InvokeAI 登录默认值",
        "level": "NOV 23 MAIN · 01:34 北京时间",
        "title": "InvokeAI 默认启用多用户登录",
        "summary": "新装或配置未明确设置时进入管理员初始化，官方 Compose 默认只绑定本机回环。",
        "why": "适合在局域网自托管的用户。升级前检查绑定地址和登录配置，并先在本机完成管理员初始化。旧单用户项目仍保留，但不会自动归入新建账户，已有工作应按项目文档迁移。变更已合入主干，部署应核对所用发行版。",
        "source": "https://github.com/invoke-ai/InvokeAI/pull/10316",
        "meta": [
          "默认启用登录",
          "Compose 回环绑定",
          "旧项目所有权需迁移"
        ]
      },
      {
        "category": "本地游戏 / Game Boy Color 像素冒险",
        "level": "趣味发现 / 11 月 23 日发布",
        "title": "Of The World 探索 Temmie Chang 的像素世界",
        "summary": "用前 15–20 分钟看看场景与角色，作者建议先玩 Escaped Chasm 和 Dweller's Empty Path。",
        "why": "网页首次加载需联网，作者提供 2 MB GBC ROM 随意付费下载，可用兼容模拟器离线游玩。网页入口未见登录要求，推荐桌面键盘，移动端未测。游戏含闪光，作者提醒重新上传网页版本可能清掉存档。源码许可未确认。",
        "source": "https://tuyoki.itch.io/of-the-world",
        "meta": [
          "11 月 23 日 01:00 发布",
          "浏览器 / GBC ROM",
          "闪光与网页存档提醒"
        ],
        "playUrl": "https://tuyoki.itch.io/of-the-world",
        "playLabel": "在线玩或下载 ROM",
        "sourceLabel": "作者页面"
      },
      {
        "category": "浏览器游戏 / 风景拼图",
        "level": "趣味发现 / 非今日发布",
        "title": "Scenic Pieces 每次拼一块风景",
        "summary": "网页试玩有六幅图，可选尺寸，也能关掉参考图只看形状。建议先玩 5–10 分钟。",
        "why": "作者于 11 月 22 日公告免费试玩，支持鼠标和触屏，试玩入口未见登录要求。桌面完整版含 60 幅图，标价 €6.99，作者提供 Windows/Linux x64 与 Apple Silicon macOS 离线版。网页需联网进入，源码许可未确认。",
        "source": "https://tidogagame.itch.io/scenic-pieces",
        "meta": [
          "11 月 22 日试玩公告",
          "鼠标 / 触屏",
          "免费试玩 / 付费完整版"
        ],
        "playUrl": "https://tidogagame.itch.io/scenic-pieces",
        "playLabel": "打开免费试玩",
        "sourceLabel": "作者页面"
      },
      {
        "category": "本地游戏 / 终端太空模拟",
        "level": "趣味发现 / 非今日发布",
        "title": "Orbital 在 Go 终端界面里玩太空小游戏",
        "summary": "Bubble Tea 做成短篇 TUI 太空模拟，适合花 5–10 分钟体验纯文字界面。",
        "why": "作者页提供可全屏的网页版本，以及 Windows/Linux x64、macOS ARM64 下载，下载可自行定价。建议桌面键盘，试玩入口未见登录要求。手机、下载版是否全程离线及源码许可未核实。",
        "source": "https://im-nova.itch.io/orbital",
        "meta": [
          "11 月 22 日 10:34 发布",
          "Go / Bubble Tea",
          "网页版与三个桌面包"
        ],
        "playUrl": "https://im-nova.itch.io/orbital",
        "playLabel": "在线玩或查看下载",
        "sourceLabel": "作者页面"
      }
    ],
    "deepDive": {
      "title": "先判断显存卸载是否在等待传输",
      "text": "模型权重只驻留一部分时，剩余权重会在推理中跨 CPU 与 GPU 传输。InvokeAI 用锁页主存和独立传输流把一部分复制藏在计算之下。试用时固定同一个模型、显存缓存与分辨率，比较开关两次的总耗时、峰值显存和主存占用，同时检查日志是否退回同步路径。完整装入显存的模型与特定量化格式不适用这组样本。",
      "source": "https://github.com/invoke-ai/InvokeAI/pull/10265"
    },
    "noise": "判断：把异步传输样本的倍数当作升级后的普遍提速，容易高估收益。模型是否部分卸载、主存是否足够，以及复制能与多少计算重叠，都会改变结果。"
  },
  {
    "date": "2026-11-22",
    "label": "NOV 22",
    "pulse": "本期关注内存开销随工作量增长的两处瓶颈。ComfyUI 优化 FLUX.2 多视角的激活内存与长视频融合缓冲。另有 NAT VLA 的流式动作接口和 Verilator 编译优化。截至北京时间 11:21，收录 6 条技术更新、3 项趣味发现。",
    "metrics": [
      {
        "value": "9",
        "label": "今日条目"
      },
      {
        "value": "5",
        "label": "本地可部署"
      },
      {
        "value": "1",
        "label": "具身进展"
      },
      {
        "value": "1",
        "label": "FPGA / EDA"
      }
    ],
    "items": [
      {
        "category": "图像生成 / FLUX.2 多视角显存",
        "level": "NOV 22 MAIN · 08:31 北京时间",
        "title": "ComfyUI 为 UltraTex 压低 FLUX.2 激活峰值",
        "summary": "按 token 分块计算投影，并减少中间张量，缓解六视角和参考图拼成超长序列时的显存压力。",
        "why": "适合用 UltraTex 做多视角纹理的开发者。作者在 Klein 9B INT8、LoRA、六视角 2048 与 DynamicVRAM 条件下，把稀疏路径激活峰值从 12.6 GB 降至 6.4 GB。8.4 GB 是该次测试能运行的可用显存，整卡门槛和其他配置仍需实测。UltraTex 输出略有差异，更新需兼容 comfy-kitchen，模型和 LoRA 授权分别核对。",
        "source": "https://github.com/Comfy-Org/ComfyUI/pull/17688",
        "meta": [
          "Klein 9B INT8 / DynamicVRAM",
          "12.6 → 6.4 GB 激活峰值",
          "源码主干"
        ]
      },
      {
        "category": "视频生成 / 长片融合缓冲",
        "level": "NOV 22 MAIN · 09:14 北京时间",
        "title": "ComfyUI 把长视频上下文窗口的累加张量移到中间设备",
        "summary": "每个去噪步骤在中间设备累加窗口结果，再把融合结果传回一次。",
        "why": "适合长视频使用上下文窗口的本地工作流。作者给出的旧路径示例是 2 分钟 4K 片段每组条件约占 2.6 GB 缓冲。可释放的显存取决于中间设备配置，主存和传输也需计入。本次未公布端到端耗时或可支持的最长片段。",
        "source": "https://github.com/Comfy-Org/ComfyUI/pull/17884",
        "meta": [
          "上下文窗口融合",
          "2 分钟 4K 缓冲示例",
          "未公布端到端基准"
        ]
      },
      {
        "category": "视频生成 / MiniMax H3 草稿分辨率",
        "level": "NOV 22 MAIN · 02:49 北京时间",
        "title": "InvokeAI 增加 H3 的 480p 和 544p 草稿预设",
        "summary": "本地视频面板与 Ideal Dimensions 节点共用尺寸规则，16:9 对应 864×480 和 960×544。",
        "why": "适合先用低分辨率排查构图和工作流的人。作者完成 CPU 尺寸测试和模拟后端浏览器检查，真实模型的出片质量、显存与速度仍待测。旧后端无法识别新选项，采用时需要匹配前后端及 H3 权重。",
        "source": "https://github.com/invoke-ai/InvokeAI/pull/10259",
        "meta": [
          "H3 / 32 像素对齐",
          "CPU 与模拟后端检查",
          "GPU 实测待补"
        ]
      },
      {
        "category": "图像生成 / AMD ROCm 空闲占用",
        "level": "NOV 21 MAIN · 非今日发布",
        "title": "InvokeAI 的 ROCm 依赖更新至 10.1",
        "summary": "作者用新版运行库解决一次出图后空闲进程持续吃满一个 CPU 核心的问题。",
        "why": "Linux Docker 内的 R9700 32 GB 样本空闲 CPU 从约一整核降到约 2%。作者在替换依赖的现有镜像里运行 1,495 次生成未报错，分支镜像、Windows 和其他 GPU 未实测。适合已有 ROCm 部署且遇到该现象的用户。",
        "source": "https://github.com/invoke-ai/InvokeAI/pull/10328",
        "meta": [
          "11 月 21 日 19:41 合入",
          "Linux / R9700 32 GB",
          "Windows 运行待验证"
        ]
      },
      {
        "category": "具身智能 / 流式 VLA 动作",
        "level": "NOV 22 MAIN · 02:26 北京时间",
        "title": "LeRobot 接入可逐段解码动作的 NAT VLA",
        "summary": "基于 LFM2-VL，将动作分块编码为有时间顺序的 token。因果解码器可先发出前段动作。",
        "why": "适合研究策略延迟的开发者。作者用 LIBERO 帧在 RTX 4090 测得首动作约 40 ms，流式与整块预测一致。代码 Apache-2.0，模型拟用 LFM Open License v1.0。合入时默认权重与 tokenizer 未公开，本次也未确认可下载。现有证据为离线帧、微调与控制循环测试，没有实体机器人、真机传感器链路或整机时延数据。",
        "source": "https://github.com/huggingface/lerobot/pull/5416",
        "meta": [
          "RTX 4090 / LIBERO 帧",
          "首动作约 40 ms",
          "默认权重尚未确认公开"
        ]
      },
      {
        "category": "FPGA / Verilator 编译优化",
        "level": "NOV 21 MAIN · 非今日发布",
        "title": "Verilator 减少 DFG 里的重复用途扫描",
        "summary": "同一驱动节点一次收集可删除的临时变量，避免为每个副本反复遍历用途。这次优化针对 DFG，上一期针对 SVA 自动机。",
        "why": "适合处理含大量重复表达式的 SystemVerilog 工程。作者的合成用例把副本从 100 增至 400 时，保留副本场景的该阶段操作数增长从 15.1 倍降到 3.9 倍。测试验证删除数量与仿真值，未公布编译墙钟时间、时序或实板数据。",
        "source": "https://github.com/verilator/verilator/pull/9310",
        "meta": [
          "11 月 21 日 20:41 合入",
          "构造用例 / DFG 操作数",
          "主干源码"
        ]
      },
      {
        "category": "浏览器游戏 / 解压削皮",
        "level": "趣味发现 / 非今日发布",
        "title": "Peel 试着削出一整条果皮",
        "summary": "慢慢拖鼠标或手指，转弯时尽量别把长皮削断。免费试玩有 5 种物品，约 10–15 分钟可到演示里程碑。",
        "why": "作者提供 HTML5 鼠标、触屏入口。11 月 21 日更新了音乐、里程碑节奏和橙子形状。进度写在浏览器里，清除站点数据可能丢失。未见试玩登录要求，离线和源码许可未确认。",
        "source": "https://nightdesk-games.itch.io/peel",
        "meta": [
          "11 月 21 日更新",
          "免费试玩 / 鼠标或触屏",
          "浏览器存档"
        ],
        "playUrl": "https://nightdesk-games.itch.io/peel",
        "playLabel": "打开网页试玩",
        "sourceLabel": "作者页面"
      },
      {
        "category": "浏览器游戏 / 太空建造经营",
        "level": "趣味发现 / 非今日发布",
        "title": "D.O.R.A. 在像素世界里经营太空机构",
        "summary": "组装一艘小飞船，再在二维星图里试飞。11 月 21 日的试玩更新加入教程，推荐留出 20–30 分钟。",
        "why": "作者页提供网页入口和约 7.2 MB 的免费 Windows 试玩包，说明支持键盘和鼠标。手机、安装包离线和源码许可未核实，网页入口需要网络，页面未见试玩账号要求。",
        "source": "https://solobandidos.itch.io/dora",
        "meta": [
          "0.0.131 / 教程",
          "HTML5 与 Windows",
          "免费试玩"
        ],
        "playUrl": "https://solobandidos.itch.io/dora",
        "playLabel": "在线玩或查看下载",
        "sourceLabel": "作者页面"
      },
      {
        "category": "浏览器游戏 / 光影布局解谜",
        "level": "趣味发现 / 非今日发布",
        "title": "Cozy Glow 把灯摆对位置",
        "summary": "给装饰物打光，却要让睡着的人和宠物待在暗处。短原型共有 10 关，建议先玩 5–10 分钟。",
        "why": "官方页有 HTML5 入口，作者标记适合移动端，具体设备与输入兼容性未实测。游戏内商店是界面演示，无真实支付。网页需联网进入，页面未见游玩账号门槛，离线与源码许可未确认。",
        "source": "https://techaris.itch.io/cozy-glow",
        "meta": [
          "11 月 19 日发布",
          "10 关原型",
          "无真实支付"
        ],
        "playUrl": "https://techaris.itch.io/cozy-glow",
        "playLabel": "打开网页游戏",
        "sourceLabel": "作者页面"
      }
    ],
    "deepDive": {
      "title": "为多视角 FLUX.2 工作流单独测量可用显存和画质",
      "text": "六视角与参考图拼成长序列时，投影会产生宽大的中间张量。按 token 分批计算可以减少同一时刻驻留的中间结果，作者在特定量化与 LoRA 条件下看到显著的显存改善。复查时可固定检查点、分辨率、视角数和种子，记录全部节点的峰值显存、耗时与纹理变化。先用最重的一组图做对照，再决定能否在目标卡上运行。",
      "source": "https://github.com/Comfy-Org/ComfyUI/pull/17688"
    },
    "noise": "判断：单个稀疏工作流的 8.4 GB 可用显存样本容易被解读成通用的 8 GB 显卡门槛。显卡容量、其他进程占用、模型驻留和节点配置都会影响结果。"
  },
  {
    "date": "2026-11-21",
    "label": "NOV 21",
    "pulse": "本期关注两个容易慢在前端的步骤。Verilator 减少断言自动机的重复构建，Yosys 复用综合遍历结果。视频与机器人方向则有 Cosmos3 并行和关节映射更新。截至北京时间 10:43，收录 7 条技术更新、3 项趣味发现。",
    "metrics": [
      {
        "value": "10",
        "label": "今日条目"
      },
      {
        "value": "6",
        "label": "本地可部署"
      },
      {
        "value": "2",
        "label": "具身进展"
      },
      {
        "value": "3",
        "label": "FPGA / EDA"
      }
    ],
    "items": [
      {
        "category": "FPGA / SystemVerilog 断言编译",
        "level": "NOV 21 MAIN · 09:36 北京时间",
        "title": "Verilator 按依赖顺序编译 SVA 自动机",
        "summary": "每个链接节点等依赖就绪后构建一次，减少在整个图上反复重算。",
        "why": "适合编译耗时主要花在复杂 SVA 的项目。作者构造的重复分支用例里，编译总耗时有 32.4 秒降到 0.13 秒的案例，取三次最快值，生成 C++ 一致。项目应单独测编译耗时与仿真吞吐，当前没有实板或两者的普适基准。",
        "source": "https://github.com/verilator/verilator/pull/9293",
        "meta": [
          "SVA 编译 / C++ 输出",
          "构造用例 32.4 → 0.13 秒",
          "主干合入"
        ]
      },
      {
        "category": "视频生成 / Cosmos3 张量并行",
        "level": "NOV 20 MAIN · 非今日发布",
        "title": "Diffusers 原生支持 Cosmos3 张量并行",
        "summary": "将注意力投影和 MLP 分片接入库内并行 API 与分片加载，统一了此前示例里的部分并行逻辑。",
        "why": "适合有多卡 PyTorch 环境的 Cosmos3 使用者。作者在 4 张 GB200 上测试，Super 官方 189 帧 720×1280 工作流与旧示例 TP4 产物逐字节一致。所测延迟中位数差异最多 1.8%，本次未加入原生上下文并行，未验证消费级显卡。代码 Apache-2.0，模型 OpenMDW 1.1。",
        "source": "https://github.com/huggingface/diffusers/pull/15137",
        "meta": [
          "11 月 20 日 11:42",
          "4× GB200 / TP4",
          "BF16 与 FP32 检查"
        ],
        "playUrl": "https://huggingface.co/nvidia/Cosmos3-Super",
        "playLabel": "模型与授权"
      },
      {
        "category": "扩散推理 / 并行随机数",
        "level": "NOV 20 MAIN · 非今日发布",
        "title": "Diffusers 同步并行组的默认随机数",
        "summary": "推理未显式传入生成器时，让并行组各 rank 使用一致的随机抽样。",
        "why": "适合维护多卡扩散推理的开发者。上游测试覆盖初始种子不同和种子相同但随机流偏移不同的场景。需包含该修复的版本，跨设备、精度和后端的完整可复现性仍需分别验证。",
        "source": "https://github.com/huggingface/diffusers/pull/15141",
        "meta": [
          "11 月 20 日 22:53",
          "PyTorch 多进程组",
          "默认 RNG 对齐"
        ]
      },
      {
        "category": "FPGA / Yosys 锁存器综合",
        "level": "NOV 20 MAIN · 非今日发布",
        "title": "Yosys 缓存 proc_dlatch 的多路器反馈遍历",
        "summary": "共享子图的遍历结果可按查询复用，避免同一节点沿不同路径被重复展开。",
        "why": "适合被综合前端卡住的 RTL 工程。作者报告 CVA6 16 项 TLB 的旧流程卡了超过 9 小时。构造用例 32 层的旧耗时约 13 小时是外推值，补丁后测试在计时精度下显示 0.00 秒，仍推断出同两个锁存器。没有时序、资源或实板结论。",
        "source": "https://github.com/YosysHQ/yosys/pull/6521",
        "meta": [
          "11 月 20 日 17:21",
          "CVA6 / proc_dlatch",
          "共享子图记忆化"
        ]
      },
      {
        "category": "FPGA / DSP 寄存器打包",
        "level": "NOV 20 MAIN · 非今日发布",
        "title": "Yosys 保留未吸收进 DSP 的寄存器初值",
        "summary": "仅清除真正移进 DSP 的位上的初值，普通触发器中的其他位保留原来的初始化。",
        "why": "适合遇到部分位带初值时综合中止的工程。上游覆盖 Xilinx DSP48E1、Spartan DSP48A1 和级联，小型案例做了等价性检查。Microchip 测试只走到 DSP 打包，因为后续综合仍不接受初始化的普通触发器。本次没有实板验证。",
        "source": "https://github.com/YosysHQ/yosys/pull/6504",
        "meta": [
          "11 月 20 日 17:17",
          "Xilinx DSP48 / Microchip",
          "综合与等价性回归"
        ]
      },
      {
        "category": "具身智能 / 关节顺序映射",
        "level": "NOV 21 MAIN · 02:59 北京时间",
        "title": "LeRobot 支持在处理流程配置关节重排",
        "summary": "新增可保存的处理步骤，按索引重排或选取观测与动作，示例展示 Unitree G1 和 SONIC 的顺序转换。",
        "why": "适合接入使用不同关节顺序的策略。采用时需从机器人与模型配置核对索引、维度及归一化统计的顺序。上游覆盖索引、张量形状与配置往返，没有发布新的权重、数据集或实体测试结果。",
        "source": "https://github.com/huggingface/lerobot/pull/5446",
        "meta": [
          "G1 / SONIC 映射示例",
          "代码与配置",
          "仅软件验证"
        ]
      },
      {
        "category": "机器人仿真 / EnvHub 发布",
        "level": "NOV 20 MAIN · 非今日发布",
        "title": "LeRobot EnvHub 改从 Hugging Face Spaces 加载环境",
        "summary": "本机和 Docker 构建路径都查找 Space，旧 Model 仓库里的环境需要迁移。",
        "why": "适合维护仿真环境的团队。迁移时需按上游说明提供 Space 的 SDK 元数据。优先选可信作者与固定修订，因为环境由代码定义。上游有针对仓库类型的测试与 SO-101 示例，未给出新真机结果或硬件性能。",
        "source": "https://github.com/huggingface/lerobot/pull/5361",
        "meta": [
          "11 月 20 日 22:17",
          "Space / Docker",
          "已有 EnvHub 部署需迁移"
        ]
      },
      {
        "category": "浏览器游戏 / 光线混色解谜",
        "level": "趣味发现 / 非今日发布",
        "title": "Prism 旋转棱镜给水晶配色",
        "summary": "转动镜子分光，把红绿蓝光束合成水晶要求的颜色。作者页现有 50 关，推荐先玩 5–10 分钟。",
        "why": "官方页可直接进入，未见游玩付费或账号要求，留言需要登录。支持鼠标点击和触屏，桌面键盘还可撤销、重置、提示。网页需联网，离线和源码许可未确认。作者说明默认发送关卡统计，可在 Save & Settings 关闭，进度可导出。",
        "source": "https://twentysixgames.itch.io/prism/devlog/1792415/drop-1-the-path-medium-prism-gets-its-teeth",
        "meta": [
          "11 月 20 日扩至 50 关",
          "桌面鼠标 / 触屏",
          "HTML5"
        ],
        "playUrl": "https://twentysixgames.itch.io/prism",
        "playLabel": "打开网页游戏",
        "sourceLabel": "作者页面"
      },
      {
        "category": "浏览器游戏 / 三维截面平台解谜",
        "level": "趣味发现 / 非今日发布",
        "title": "FLATLANDER 用切面把勺子变成电梯",
        "summary": "前后滑动切面，同一个三维物体会在当前平面形成不同落脚点。先用 10–15 分钟试第一组物件。",
        "why": "作者提供桌面网页入口，以及未签名的 Windows 下载包。用键盘或手柄，网页去官方页直接打开，未见账号或网页付费要求。作者称会保存进度，清站点数据前留意存档。手机、离线和源码许可未确认。",
        "source": "https://superiorg.itch.io/flatlander",
        "meta": [
          "11 月 20 日发布",
          "桌面键盘 / 手柄",
          "官方网页可玩"
        ],
        "playUrl": "https://superiorg.itch.io/flatlander",
        "playLabel": "在线玩或查看下载",
        "sourceLabel": "作者页面"
      },
      {
        "category": "本地游戏 / 单键跑酷",
        "level": "趣味发现 / 非今日发布",
        "title": "MARU RUN 用一次跳跃跨过越来越快的路面",
        "summary": "球会自己前进，空格或点屏幕跳跃。速度升高后可以挑战个人距离记录，建议先跑 3–5 分钟。",
        "why": "官方页有在线入口和 55 kB 离线 HTML 包，桌面用空格，手机建议横屏轻触。未见付费或账号要求。作者称成绩和成就存在浏览器里，清数据可能丢失。源码许可未确认。",
        "source": "https://ti63.itch.io/maru-run",
        "meta": [
          "11 月 20 日 22:49 发布",
          "桌面 / 手机横屏",
          "作者提供离线 HTML"
        ],
        "playUrl": "https://ti63.itch.io/maru-run",
        "playLabel": "在线玩或下载离线版",
        "sourceLabel": "作者页面"
      }
    ],
    "deepDive": {
      "title": "把断言编译耗时和仿真吞吐分开测",
      "text": "SVA 编译会将序列和重复分支展开成自动机。旧实现在依赖尚未全部解析时对整个图多轮扫过。按依赖顺序生成链接后，共享节点只需计算一次，所列测试的生成 C++ 保持一致。项目可挑一组带长重复分支的真实断言，用相同版本配置比较冷编译耗时、生成物和运行阶段吞吐。构造用例的收益主要来自被消掉的重复展开。",
      "source": "https://github.com/verilator/verilator/pull/9293"
    },
    "noise": "判断：编译基准上的百倍提速用于推断整套回归或实板频率，容易高估收益。总耗时还取决于生成的 C++ 编译、仿真执行及其他前端阶段。"
  },
  {
    "date": "2026-11-20",
    "label": "NOV 20",
    "pulse": "本期最值得复查的是接口兼容性和验证细节。Diffusers 可接收另一套训练工具的 LoRA，ComfyUI 可读新版 SPZ，Yosys 和 LeRobot 分别修复了会影响验证结果的状态与输入。研究截至北京时间 11:04，收录 7 条技术更新和 3 项趣味发现。",
    "metrics": [
      {
        "value": "10",
        "label": "今日条目"
      },
      {
        "value": "5",
        "label": "本地可部署"
      },
      {
        "value": "2",
        "label": "具身进展"
      },
      {
        "value": "2",
        "label": "FPGA / EDA"
      }
    ],
    "items": [
      {
        "category": "视频生成 / HunyuanVideo LoRA",
        "level": "NOV 19 MAIN · 非今日发布",
        "title": "Diffusers 可加载 musubi-tuner 训练的 HunyuanVideo LoRA",
        "summary": "识别 musubi-tuner 的权重键格式，将缩放系数并入权重后，交给现有转换器。",
        "why": "适合在训练工具和 Diffusers 之间迁移 LoRA。作者核对 520 个模块的权重形状，无缺失或不匹配。相关 CPU 测试通过，未提供完整 GPU 出片的画质或显存数据。需要含补丁的 Diffusers 构建、匹配的基模及 LoRA，权重许可分别核对。",
        "source": "https://github.com/huggingface/diffusers/pull/15346",
        "meta": [
          "11 月 19 日 14:38",
          "musubi-tuner / Diffusers",
          "CPU 测试与形状对照"
        ]
      },
      {
        "category": "三维重建 / Gaussian Splat 格式",
        "level": "NOV 20 MAIN · 07:15 北京时间",
        "title": "ComfyUI 可读取 SPZ v4 点云",
        "summary": "File3DToSplat 识别新版头部，并用 Zstandard 解码位置、透明度、颜色、尺度和旋转。",
        "why": "适合将新版 SPZ 导入 ComfyUI 工作流。需要 Python 3.14+ 的标准库或已装 backports.zstd，旧版 SPZ 解码路径保留。此读取路径跳过球谐系数，不能把它当成保留全部渲染属性的转换。变更说明没有给出大场景内存或速度数据。",
        "source": "https://github.com/Comfy-Org/ComfyUI/pull/17852",
        "meta": [
          "SPZ v4 / Zstandard",
          "主干更新",
          "不读取球谐系数"
        ]
      },
      {
        "category": "视频生成 / H3 条件控制",
        "level": "NOV 19 MAIN · 非今日发布",
        "title": "InvokeAI 支持按任务切换 H3 混合检查点",
        "summary": "支持双任务的检查点可在 FL2VA 与 Ref2VA 之间选择，设置会传入模型加载、工作流和参数召回。",
        "why": "适合已有混合检查点且想复用同一权重的用户。自动检测仍是默认。显式切换需要适配检查点。作者覆盖双向切换与召回测试，未跑 GPU 推理和安装部署。本期没有显存或速度基准。",
        "source": "https://github.com/invoke-ai/InvokeAI/pull/10141",
        "meta": [
          "11 月 19 日 12:09",
          "双任务检查点",
          "工作流与召回测试"
        ]
      },
      {
        "category": "FPGA / Yosys 锁存器综合",
        "level": "NOV 20 MAIN · 03:03 北京时间",
        "title": "Yosys 修复 async2sync 转换后丢失锁存器状态",
        "summary": "异步复位或置位解除时，旧转换可能丢失已写入的状态。更新令内部保存状态跟随输出值。",
        "why": "适合对 GateMate CC_DLT 或相关异步控制锁存器使用 async2sync 的 RTL 工程。提交用两种复位值做三步 SAT 检查。采用时可用自己的 RTL 与转换后网表做等价性验证，当前没有实板、时序或资源指标。",
        "source": "https://github.com/YosysHQ/yosys/pull/6520",
        "meta": [
          "GateMate CC_DLT",
          "主干 / SAT 最小用例",
          "无实板时序数据"
        ]
      },
      {
        "category": "FPGA / Gowin GW5 位流",
        "level": "NOV 19 MAIN · 非今日发布",
        "title": "Apycula 修正 GW5 B 位 I/O 逻辑位流位置",
        "summary": "打包与反解改读写 IOBB 的偏移单元。此前在主单元读写时会漏掉 B 位逻辑配置。",
        "why": "适合用 GW5 串并转换或 DDR I/O 的开发者。作者对 GW5A-25A 做分块随机测试和样例回放，部分配置仍与厂商输出不同。60B、138C 复用代码和布局，但尚无法做端到端验证。本期没有实板或时序数据。",
        "source": "https://github.com/YosysHQ/apicula/pull/639",
        "meta": [
          "11 月 19 日 23:29",
          "GW5A-25A / 位流对照",
          "60B、138C 待验证"
        ]
      },
      {
        "category": "具身智能 / 语言条件仿真评估",
        "level": "NOV 19 MAIN · 非今日发布",
        "title": "LeRobot 给 ALOHA 与 PushT 传入训练数据里的任务指令",
        "summary": "将评估传给语言策略的默认文本从 Gym 环境 ID 改为参考数据集指令，允许为自己的模型覆盖。",
        "why": "适合评估 SmolVLA 等策略。作者在 M1 Pro MPS 的 ALOHA 转移方块仿真中，同组 50 回合触碰从 0 到 32 次，成功从 0 到 2 次。结果显示提示词会影响策略行动，成功率仍低。更新的是评估代码，沿用参考数据和检查点，未作真机验证。",
        "source": "https://github.com/huggingface/lerobot/pull/5390",
        "meta": [
          "11 月 19 日 18:44",
          "M1 Pro / MPS",
          "ALOHA 仿真 2/50"
        ]
      },
      {
        "category": "机器人仿真 / 服务生命周期",
        "level": "NOV 20 MAIN · 00:21 北京时间",
        "title": "LeRobot 修复仿真服务退出时可能卡住的问题",
        "summary": "SIGTERM 与 SIGINT 的处理函数只设置停止标志，清理交还服务循环，避免在同一线程重复获取锁。",
        "why": "适合在批处理调度或反复重启环境服务时使用。作者在 macOS 与 Linux ARM64 CPU 环境各有 236 项通过，1 项 CUDA 测试跳过。回归覆盖条件锁持有时的信号与监听器释放，未评估故障发生频率或实体设备行为。",
        "source": "https://github.com/huggingface/lerobot/pull/5295",
        "meta": [
          "Zenoh 1.10.2",
          "macOS / Linux ARM64",
          "受控退出回归"
        ]
      },
      {
        "category": "浏览器游戏 / 函数组合解谜",
        "level": "趣味发现 / 非今日发布",
        "title": "Cube Composer 把彩色方块变成目标图案",
        "summary": "点击或拖入一串变换，让方块堆叠、筛选和变色，逐关匹配目标。建议从开头几关玩 10 分钟。",
        "why": "作者网页可直接打开，未见登录或付费入口。桌面鼠标可点选或拖拽，手机与网页离线未测试。PureScript 源码采用 MIT。仅核对官方页面，未实际试玩。",
        "source": "https://github.com/sharkdp/cube-composer",
        "meta": [
          "逻辑谜题",
          "桌面鼠标",
          "MIT"
        ],
        "playUrl": "https://david-peter.de/cube-composer/",
        "playLabel": "打开网页游戏",
        "sourceLabel": "项目源码"
      },
      {
        "category": "创意编程 / 点阵动画",
        "level": "趣味发现 / 非今日发布",
        "title": "tixy.land 用一行表达式画动画",
        "summary": "在输入框改动时间和坐标的表达式，观察点阵如何出现波纹、棋盘或旋转图案。建议用 5–10 分钟改一个例子。",
        "why": "网页有直接输入框，未见账号或付费要求。桌面用键盘输入，手机和离线未测试。作者公开源码，未确认代码许可。仅核对页面入口，未实际操作。",
        "source": "https://github.com/aemkei/tixy",
        "meta": [
          "短表达式 / 点阵",
          "浏览器键盘",
          "许可未确认"
        ],
        "playUrl": "https://tixy.land/",
        "playLabel": "打开点阵编辑器",
        "sourceLabel": "项目源码"
      },
      {
        "category": "本地游戏 / Game Boy 平台跳跃",
        "level": "趣味发现 / 非今日发布",
        "title": "Lead Kid 试玩版练短跳与单屏闯关",
        "summary": "小铅块只能跳一点点，碰到障碍就从当前房间重来。试玩含首关，建议先玩 5–10 分钟，可把速度减半。",
        "why": "作者提供网页试玩和 64 KB 的 Game Boy ROM。桌面可用方向键或 A/D 移动，X/Z 等键跳跃。网页可直接进入，作者主页另有付费标价。已有兼容模拟器可用 ROM 离线，手机未测试。试玩代码 GPL-3.0，完整版本状态未核实。",
        "source": "https://github.com/BitBangGames/lead_kid_demo",
        "meta": [
          "首关试玩",
          "浏览器 / Game Boy ROM",
          "GPL-3.0 试玩代码"
        ],
        "playUrl": "https://bit-bang-games.itch.io/lead-kid",
        "playLabel": "网页试玩或下载 ROM",
        "sourceLabel": "项目源码"
      }
    ],
    "deepDive": {
      "title": "先验证语言提示，再解释机器人仿真分数",
      "text": "训练数据中的自然语言指令决定了策略见到的任务条件。评估时误传环境 ID，即使模型、相机和种子一致，也会改变输入分布。LeRobot 的对照中，恢复数据集指令后出现更多有效接触，但成功只有 2/50。复现时可固定权重与种子，记录实际传入的文本，并同时比较接触、完成和失败原因。这样能区分评估接线失误和策略能力不足。",
      "source": "https://github.com/huggingface/lerobot/pull/5390"
    },
    "noise": "判断：支持更多导入格式容易被解读成跨工具无损互通。LoRA 的转换需要匹配基模，SPZ 的读取路径也只覆盖部分属性。看重画质或完整属性时，应先用自己的样例做对照。"
  },
  {
    "date": "2026-11-19",
    "label": "NOV 19",
    "pulse": "图像工具的编辑能力与跨设备运行继续改进，VHDL 仿真也修正了一个会改变信号时间的观察器问题。截至北京时间 10:07，收录 7 条技术更新和 3 项趣味发现。",
    "metrics": [
      {
        "value": "10",
        "label": "今日条目"
      },
      {
        "value": "6",
        "label": "本地可部署"
      },
      {
        "value": "2",
        "label": "具身进展"
      },
      {
        "value": "2",
        "label": "FPGA / EDA"
      }
    ],
    "items": [
      {
        "category": "图像编辑 / 可编辑矢量图层",
        "level": "NOV 19 MAIN · 09:43 北京时间",
        "title": "InvokeAI Canvas 增加矢量图层和样条编辑",
        "summary": "可以绘制形状，移动贝塞尔控制点，再把描边或闭合路径填充到独立栅格图层。",
        "why": "适合反复修改图像引导线和形状的用户。保存时保留可编辑路径，项目使用 Canvas schema 7。合并说明所列的单元、浏览器功能与构建性能检查通过，该轮浏览器性能检查失败，后续项目文件与无障碍检查未运行。需要含该更新的构建。",
        "source": "https://github.com/invoke-ai/InvokeAI/pull/10281",
        "meta": [
          "本地 Canvas",
          "贝塞尔路径 / 栅格化",
          "浏览器性能检查有失败"
        ]
      },
      {
        "category": "图像生成 / CPU VAE 与加速器协同",
        "level": "NOV 19 MAIN · 08:23 北京时间",
        "title": "InvokeAI 修复 FLUX 流程跨设备传递",
        "summary": "VAE 估算和分块判断跟随实际计算设备，编码完成再把条件张量移给去噪模型。",
        "why": "适合在加速器会话里把 VAE 放在 CPU 的用户，涉及 FLUX Fill 和 Control LoRA。作者在 Windows 用 CPU fp32 和 meta 测试共通过 124 项，未运行实体 GPU 或完整模型生成。尚无峰值内存与耗时对照。",
        "source": "https://github.com/invoke-ai/InvokeAI/pull/10145",
        "meta": [
          "Windows / CPU 路径已测",
          "FLUX Fill / Control LoRA",
          "完整 GPU 流程待测"
        ]
      },
      {
        "category": "FPGA / GHDL 与 cocotb 仿真",
        "level": "NOV 19 MAIN · 03:50 北京时间",
        "title": "GHDL 修正 VPI 只读回调导致的时间推进错误",
        "summary": "挂上只读观察器后，原定在下一时刻发生的 VHDL 事务可能被提前执行。修复在回调结束后重新计算下个时刻前清理活动链。",
        "why": "适合使用 cocotb ReadOnly 的 VHDL 工程。维护者的 20 μs 用例中，三个旧构建均有 142 个事件移位，修复后日志与不挂 VPI 的基线逐字节一致，VPI 测试 23/23 通过。应使用含修复的 GHDL 构建并重跑自己的波形回归。",
        "source": "https://github.com/ghdl/ghdl/pull/3512",
        "meta": [
          "GHDL 7.0.0-dev 主干",
          "23 项 VPI 测试",
          "仿真事件时序"
        ]
      },
      {
        "category": "FPGA / Gowin DSP 位流打包",
        "level": "NOV 19 MAIN · 04:39 北京时间",
        "title": "Apycula 对齐 Gowin DSP 默认参数",
        "summary": "缺省复位模式改为同步，PADD 的 BSEL 默认改为 1，同时修正 ALU54D 特定寄存器配置。",
        "why": "适合使用 Gowin DSP 原语的开发者。作者使用本地 Yosys、nextpnr 主干与 Gowin IDE 1.9.10.03 对照，GW1N-9C、GW2A-18C 的缺省和显式参数位流对齐。部分结果仍与厂商输出存在差异，未提供板上时序或资源利用对照。",
        "source": "https://github.com/YosysHQ/apicula/pull/624",
        "meta": [
          "GW1N-9C / GW2A-18C",
          "位流回放对照",
          "厂商差异仍存在"
        ]
      },
      {
        "category": "具身智能 / FastWAM 权重加载",
        "level": "NOV 19 MAIN · 00:03 北京时间",
        "title": "LeRobot 用 CPU 暂存 FastWAM 检查点",
        "summary": "加载时先把检查点读入 CPU，避免显卡上同时保留模型和额外的整份权重。",
        "why": "公开权重面向 LIBERO 双 RGB 相机 224 像素输入，还用机器人状态和任务上下文。作者在 32 GB Radeon AI PRO R9700、ROCm、BF16 跑通加载与推理，加载峰值分配 23.13 GiB。主机 RAM 未量化，模型卡未声明权重许可，本次验证未涉及实体机械臂。",
        "source": "https://github.com/huggingface/lerobot/pull/5237",
        "meta": [
          "R9700 32 GB / BF16",
          "加载峰值 23.13 GiB",
          "LIBERO 仿真策略"
        ],
        "playUrl": "https://huggingface.co/lerobot/fastwam_libero_uncond_2cam224",
        "playLabel": "查看模型卡"
      },
      {
        "category": "机器人仿真 / 评估数据集",
        "level": "NOV 19 MAIN · 03:02 北京时间",
        "title": "LeRobot 保存达到步数上限的评估轨迹",
        "summary": "评估器与录像写入器采用同一回合边界，达到上限时保存轨迹和成功标志。",
        "why": "适合离线分析失败样本和重跑仿真评估。作者用 macOS arm64、CPU 和玩具仿真环境复现缺失轨迹，实际写入并重读磁盘数据集，11 项测试通过。没有新增实机任务、权重或数据集。",
        "source": "https://github.com/huggingface/lerobot/pull/5405",
        "meta": [
          "CPU / macOS arm64",
          "磁盘数据集回归",
          "玩具仿真环境"
        ]
      },
      {
        "category": "图像工作流 / 自托管缓存",
        "level": "NOV 18 MAIN · 非今日发布",
        "title": "ComfyUI 可在缓存命中时重写输出文件",
        "summary": "增加可选参数，重复提交任务时可以重新执行保存节点，让清理过的产物重新落盘。",
        "why": "适合会上传并清理生成文件的自托管服务。上游仍可使用缓存，付费 API 节点排除在强制重跑之外。作者有真实测试服务器回归。发布于 11 月 18 日 12:27，默认关闭，需要含该选项的构建。",
        "source": "https://github.com/Comfy-Org/ComfyUI/pull/17809",
        "meta": [
          "本地 / 自托管",
          "重新编码与写文件",
          "opt-in"
        ]
      },
      {
        "category": "互动地图 / 历史时间轴",
        "level": "趣味发现 / 非今日发布",
        "title": "江山时序：沿着朝代和诗人的路线看地图",
        "summary": "拖动时间轴切换朝代，点城名查古今沿革，或试试地图里的十题地点定位。建议玩 10–15 分钟。",
        "why": "作者网页可直接打开，未见付费或登录要求。桌面滚轮缩放、拖拽和方向键交互有说明，手机与离线体验未测试。源码 GPL-3.0，历史疆界为项目标注的示意范围。",
        "source": "https://github.com/DeanChensj/jiangshan-map",
        "meta": [
          "浏览器 / 地图问答",
          "桌面鼠标键盘",
          "GPL-3.0"
        ],
        "playUrl": "https://deanchen.me/jiangshan-map/",
        "playLabel": "打开互动地图",
        "sourceLabel": "项目源码"
      },
      {
        "category": "浏览器游戏 / 旋转星球平台跳跃",
        "level": "趣味发现 / 非今日发布",
        "title": "Planet Climb：绕着小行星跳一圈",
        "summary": "用 A/D 移动、N 跳跃，在环形场景体验重力方向。建议用桌面键盘玩 3–5 分钟。",
        "why": "作者提供 HTML5 入口，未见网页付费或登录要求。11 月 17 日的更新修复全屏，项目仍是原型，关卡尚未成形且无音乐。手机、离线及源码许可未核实，未实际试玩。",
        "source": "https://codefraction.itch.io/games-now-game-jam",
        "meta": [
          "11 月 17 日更新",
          "HTML5 / 键盘",
          "Game Jam 原型"
        ],
        "playUrl": "https://codefraction.itch.io/games-now-game-jam",
        "playLabel": "打开网页游戏",
        "sourceLabel": "作者页面"
      },
      {
        "category": "互动可视化 / 排序算法",
        "level": "趣味发现 / 非今日发布",
        "title": "VisuAlgo：给同一组数字换一种排序法",
        "summary": "选冒泡或快速排序，逐帧观察相同输入下比较和交换的顺序。适合用 5–10 分钟比较两个版本。",
        "why": "排序动画公开访问，桌面用鼠标点播放或单步。站点另有登录和测验功能，当前公开动画入口未见付款要求。网页需联网，手机和离线使用未测试，当前版本源码许可未核实。",
        "source": "https://visualgo.net/en",
        "meta": [
          "经典发现",
          "公开动画入口",
          "桌面鼠标"
        ],
        "playUrl": "https://visualgo.net/en/sorting",
        "playLabel": "打开排序动画",
        "sourceLabel": "作者页面"
      }
    ],
    "deepDive": {
      "title": "给 HDL 测试台加一条观察器对照",
      "text": "GHDL 查找下一时刻时会填充活动链；只读回调结束后再查一次，旧实现可能把残留活动误认成同一时刻的 delta cycle。修复在重新查询前清理活动链。升级后可以用同一 VHDL 测试台比较有无被动监视器的事件日志，重点检查延后赋值、delta cycle 和波形时间戳。项目结果覆盖所列 VPI 用例，其他模拟器和复杂设计需分别验证。",
      "source": "https://github.com/ghdl/ghdl/pull/3512"
    },
    "noise": "判断：FastWAM 在一张 32 GB 显卡上成功加载的数字，外推到更小显存或长期实时控制时容易过于乐观。运行时还要测整条感知与推理链路的延迟、内存和稳定性。"
  },
  {
    "date": "2026-11-18",
    "label": "NOV 18",
    "pulse": "今天关注仿真场景的交接与本地工具的实测边界。Isaac Lab 能把初始化环境导出为 USD，AMD 视频推理、Gowin 工具链测试与 YAM 控制器也有可核实的进展。研究截至北京时间 10:10，共 5 条技术更新与 3 项趣味发现。",
    "metrics": [
      {
        "value": "8",
        "label": "今日条目"
      },
      {
        "value": "2",
        "label": "本地可部署"
      },
      {
        "value": "3",
        "label": "具身进展"
      },
      {
        "value": "1",
        "label": "FPGA / EDA"
      }
    ],
    "items": [
      {
        "category": "机器人仿真 / OpenUSD 场景导出",
        "level": "NOV 18 MAIN · 08:28 北京时间",
        "title": "Isaac Lab 可导出初始化后的单个仿真环境",
        "summary": "把关节、惯量、接触材质等运行时状态写入 USD，可用 Newton、PhysX 或 OVPhysX 各自的导入路径重建场景。",
        "why": "适合把训练环境交给独立仿真进程的开发者。导出发生在启动随机化之前，依赖所用后端和 USD 资源。Newton 短时回放对照仍显示碰撞设置等差异，未涉及真机。",
        "source": "https://github.com/isaac-sim/IsaacLab/pull/8568",
        "meta": [
          "主干已合入",
          "单环境 / 场景资产",
          "仿真回放"
        ]
      },
      {
        "category": "视频生成 / ROCm 注意力",
        "level": "NOV 17 MAIN · 非今日发布",
        "title": "Diffusers 为 AMD gfx1100 优化长序列注意力",
        "summary": "K/V 合计达到 60 MiB 时先转成连续布局，再调用原生 SDPA。",
        "why": "作者用 32 GB Radeon Pro W7800、BF16 和分组卸载运行 LTX-2.5，960×544、121 帧、8 步时，单个 Transformer 步骤从 9.26 秒降到 6.81 秒，潜变量逐位一致。当前限 gfx1100、非 torch.compile 路径；Diffusers 代码 Apache-2.0，权重按各模型条款。",
        "source": "https://github.com/huggingface/diffusers/pull/15291",
        "meta": [
          "11 月 17 日 20:13",
          "W7800 32 GB / ROCm",
          "单步基准"
        ]
      },
      {
        "category": "FPGA / Gowin 工具链测试",
        "level": "NOV 17 MAIN · 非今日发布",
        "title": "Apicula 用开发版 Yosys 和 nextpnr 跑位流测试",
        "summary": "CI 将 Gowin 分块随机测试从固定的 YoWASP 环境切到开发版工具。",
        "why": "GW1N-9C、GW2A-18C、GW5A-25A 的通过、跳过和预期失败数与主干基线一致。Tang Nano 9K 和 20K 的开发版实板 CI 也通过。复现需要项目容器、Gowin IDE 与器件数据库；没有新增器件、时序或资源占用数据。",
        "source": "https://github.com/YosysHQ/apicula/pull/618",
        "meta": [
          "11 月 17 日 21:21",
          "Yosys 0.71+50 / nextpnr 开发版",
          "Tang Nano 实板 CI"
        ]
      },
      {
        "category": "具身智能 / YAM 控制与反馈",
        "level": "NOV 17 MAIN · 非今日发布",
        "title": "LeRobot 改善 YAM 启停与 CAN 反馈",
        "summary": "由 motorbridge 同时提供帧状态与时间，单臂标定时可保留另一臂的控制环。",
        "why": "作者报告 123 项自动化测试通过，并列出单臂和双臂 YAM 实机测试，未量化任务成功率。需要 YAM 和 CAN、motorbridge 0.6；启用重力补偿还需 placo 和公开 URDF。更新范围是控制代码与模型描述，无新数据集或策略权重。",
        "source": "https://github.com/huggingface/lerobot/pull/5380",
        "meta": [
          "11 月 17 日 19:08",
          "YAM 单臂 / 双臂",
          "有作者实机测试"
        ]
      },
      {
        "category": "具身智能 / Unitree H2 步态训练",
        "level": "NOV 17 MAIN · 非今日发布",
        "title": "Isaac Lab 加入 Unitree H2 平地和崎岖地形任务",
        "summary": "公开 H2 仿真资产新增 RSL-RL PPO 配置，活跃碰撞体从 23 个减到 5 个。",
        "why": "适合研究速度跟踪与步态的用户。作者在 Newton + MuJoCo Warp 3.17 和 OvPhysX 各做了 8 环境×128 步的冒烟检查。训练代码和资产入口随主干，暂无新训练结果、实体传感器配置、权重或真机数据。",
        "source": "https://github.com/isaac-sim/IsaacLab/pull/8908",
        "meta": [
          "11 月 17 日 04:24",
          "公开 USD / PPO 配置",
          "仅仿真冒烟检查"
        ]
      },
      {
        "category": "浏览器游戏 / 同屏合作解谜",
        "level": "趣味发现 / 非今日发布",
        "title": "Between Two Notes：用两个人的路线点亮桥",
        "summary": "两名角色各走一条路，用音符开关给对方搭桥。试玩含 8 关，建议先玩 10–20 分钟。",
        "why": "官方免费 HTML5 试玩无需安装，推荐桌面用 WASD 和方向键同屏合作，也可单人操控，有触屏选项。网页进入需联网，页面提供自动存档，清除站点数据可能丢失进度。账号、离线及源码许可未验证，未实际试玩。",
        "source": "https://tinyparadox.itch.io/between-two-notes-demo",
        "sourceLabel": "作者页面 ↗",
        "meta": [
          "11 月 17 日 00:34",
          "免费试玩 / 另有完整版",
          "桌面键盘 / 触屏"
        ],
        "playUrl": "https://tinyparadox.itch.io/between-two-notes-demo",
        "playLabel": "在线试玩"
      },
      {
        "category": "浏览器游戏 / 数字连线",
        "level": "趣味发现 / 非今日发布",
        "title": "Pipknot：把骰子点数连成目标和",
        "summary": "拖过接触的小骰子，让点数加总到目标。连得越长得分越高，建议玩 5–10 分钟。",
        "why": "官方页提供 HTML5 入口和 49 MB macOS 下载。网页建议电脑鼠标拖拽，页面未显示网页付费门槛。手机、离线、账号和源码许可未验证，未实际试玩。",
        "source": "https://lativegames.itch.io/pipknot",
        "sourceLabel": "作者页面 ↗",
        "meta": [
          "11 月 14 日发布",
          "HTML5 / 鼠标",
          "macOS 可下载"
        ],
        "playUrl": "https://lativegames.itch.io/pipknot",
        "playLabel": "在线玩 / 下载"
      },
      {
        "category": "浏览器游戏 / 二元数独",
        "level": "趣味发现 / 非今日发布",
        "title": "0h h1：只用两种颜色填满棋盘",
        "summary": "不能三个同色相邻，每行每列红蓝数量相等，且各行各列不能重复。建议先用 4×4 玩 5–10 分钟。",
        "why": "官方免费网页用点击或轻触，也提供 iOS 和 Android 链接。账号用于可选成就与排行榜。首次打开网页需联网，离线和源码许可未验证，未实际试玩。",
        "source": "https://0hh1.com/",
        "sourceLabel": "作者页面 ↗",
        "meta": [
          "经典发现",
          "免费 / 鼠标或触屏",
          "iOS / Android"
        ],
        "playUrl": "https://0hh1.com/",
        "playLabel": "在线玩"
      }
    ],
    "deepDive": {
      "title": "用一次来回导入测试验证 USD 仿真场景",
      "text": "Isaac Lab 先读取已初始化环境的引擎值，再把 USD 本身没表达的关节驱动、惯量和材质补写到导出层。导出针对一个环境及其后端，启动随机化、接触设置和部分执行器细节仍会影响回放。建议固定资产版本、时间步和输入，在训练端与目标引擎比较短时回放的位姿和接触，再用它来交接策略验证。",
      "source": "https://github.com/isaac-sim/IsaacLab/pull/8568"
    },
    "noise": "判断：把视频生成里一个注意力算子或一个 Transformer 步骤的提速直接换算成整段视频的出片时间，容易高估收益。VAE、分组卸载和 I/O 也要计入。"
  },
  {
  "date": "2026-11-17",
  "label": "NOV 17",
  "pulse": "图像工具继续降低量化模型接入和离线使用摩擦，AMD 显存估算也更贴近实测。",
  "metrics": [
    {
      "value": "3",
      "label": "今日条目"
    },
    {
      "value": "3",
      "label": "本地部署"
    }
  ],
  "items": [
    {
      "category": "图像生成 / GGUF 量化",
      "level": "NOV 17 MAIN · 北京时间",
      "title": "InvokeAI 支持 SD 3.5 GGUF Transformer",
      "summary": "支持 Medium、Large、Large Turbo 的 GGUF 主模型，线性层保持量化。",
      "why": "适合本地图像生成；须另装 T5、CLIP-L、CLIP-G 和 VAE，支持匹配 SD3 LoRA；主干改动，显存需求及各量化文件和模型许可应分别核实。",
      "source": "https://github.com/invoke-ai/InvokeAI/pull/9972",
      "meta": [
        "GGUF Transformer",
        "独立编码器 / VAE",
        "许可及显存另核"
      ]
    },
    {
      "category": "图像生成 / ROCm 显存管理",
      "level": "NOV 17 MAIN · 北京时间",
      "title": "Qwen-Image-2.1 调整 AMD VAE 内存预留",
      "summary": "根据不同设备、精度与分配器的测量修正解码工作内存估算。",
      "why": "Linux W7900 的 1024² BF16 样本峰值 11.81 GiB，旧预留 8.4、新预留 12.86 GiB；更准确的预留有助于避免错误调度，不等于实际显存降低。",
      "source": "https://github.com/invoke-ai/InvokeAI/pull/10043",
      "meta": [
        "ROCm / W7900",
        "1024² BF16 实测",
        "预留不等于用量"
      ]
    },
    {
      "category": "图像修复 / 离线部署",
      "level": "NOV 17 MAIN · 北京时间",
      "title": "PatchMatch 升级以支持离线加载",
      "summary": "InvokeAI 将 pypatchmatch 升至 2.2，原生库随平台 wheel 分发。",
      "why": "Windows 旧版导入时访问 GitHub API，断网时可能丢失修补选项；新版加载不需联网或本机编译。适合离线工作站，需更新依赖并匹配系统架构；安装阶段仍需获取 wheel。",
      "source": "https://github.com/invoke-ai/InvokeAI/pull/10298",
      "meta": [
        "Windows / Linux / macOS",
        "运行加载可离线",
        "依赖须先安装"
      ]
    }
  ],
  "deepDive": {
    "title": "GGUF 量化与完整工作流的显存预算",
    "text": "GGUF 把 Transformer 权重保持打包形式，但 SD 3.5 仍需三种文本编码器及 VAE，LoRA 和反量化也有临时开销。应统计完整流程峰值显存，不要用单个 GGUF 文件大小作为总需求；先核对编码器、VAE 和权重授权再试小图。",
    "source": "https://github.com/invoke-ai/InvokeAI/pull/9972"
  },
  "noise": "判断：量化权重体积缩小不等于整条图像生成流水线按同样比例节省显存。"
},
  {
  "date": "2026-11-16",
  "label": "NOV 16",
  "pulse": "图像生成工具正在补齐放大精修与历史工作流的可复现性。",
  "metrics": [
    {
      "value": "3",
      "label": "今日条目"
    },
    {
      "value": "3",
      "label": "本地部署"
    }
  ],
  "items": [
    {
      "category": "图像超分 / 生成式精修",
      "level": "NOV 16 MAIN · 北京时间",
      "title": "InvokeAI 放大组件支持 MOSS-Image",
      "summary": "复用现有 MOSS 去噪和 FLUX.2 分块 VAE 完成放大精修。",
      "why": "适合已有 MOSS 工作流的用户；需兼容模型、Qwen3.5 9B 编码器及 VAE，主干改动，显存门槛未公布。默认 30 步且放大分辨率执行；作者完成单次本地出图，未提供速度或画质对照。模型许可另核。",
      "source": "https://github.com/invoke-ai/InvokeAI/pull/10257",
      "meta": [
        "主干更新",
        "编码器 9B / VAE",
        "无显存数据"
      ]
    },
    {
      "category": "图像生成 / 工作流复现",
      "level": "NOV 16 MAIN · 北京时间",
      "title": "InvokeAI 记住 SD3 编码器选择",
      "summary": "修复 Recall all / Remix 丢失 T5、CLIP-L、CLIP-G 自定义选择的问题。",
      "why": "适合复现历史图像的用户；需已安装兼容编码器。作者 772 项针对性测试通过、浏览器使用模拟服务；SD3 推理未运行，不能声称完成实际生成验证。",
      "source": "https://github.com/invoke-ai/InvokeAI/pull/10228",
      "meta": [
        "SD3 / 元数据",
        "模拟服务测试",
        "SD3 推理未测"
      ]
    },
    {
      "category": "图像编辑 / 参考图",
      "level": "NOV 16 MAIN · 北京时间",
      "title": "InvokeAI 修复 FLUX Kontext 改名后参考图失效",
      "summary": "模型重命名后继续按已安装模型绑定参考图。",
      "why": "适合使用 Generate 或 Canvas 的 Kontext 用户；已有兼容模型是前提。作者用模拟目录验证重命名及保存重载，不能推断实测画质。",
      "source": "https://github.com/invoke-ai/InvokeAI/pull/10238",
      "meta": [
        "FLUX.1 Kontext",
        "参考图兼容",
        "浏览器模拟测试"
      ]
    }
  ],
  "deepDive": {
    "title": "生成式放大需要留意计算成本",
    "text": "MOSS 精修使用输入潜变量及分块 VAE，再在放大分辨率上进行去噪。分块 VAE 并不保证整个生成流程都低显存；CFG 大于 1 时每步涉及两次 Transformer 计算。建议固定输入和参数，先用较小尺寸对比耗时、峰值显存与细节，再调整步数。",
    "source": "https://github.com/invoke-ai/InvokeAI/pull/10257"
  },
  "noise": "判断：软件支持某架构不代表它在所有消费级显卡上流畅；目前没有通用显存或速度测试。"
},
  {
  "date": "2026-11-15",
  "label": "NOV 15",
  "pulse": "本地多模态图像编码更快，推理服务更重视异常请求和连接可靠性。",
  "metrics": [
    {
      "value": "3",
      "label": "今日条目"
    },
    {
      "value": "3",
      "label": "本地部署"
    }
  ],
  "items": [
    {
      "category": "本地多模态 / SYCL 图像编码",
      "level": "NOV 15 MAIN · 北京时间",
      "title": "llama.cpp 优化 Intel SYCL 图像编码",
      "summary": "oneDNN 注意力路径支持无掩码图像编码层，未融合时回退 TILE。",
      "why": "作者 B70、Muse Glimmer Q6_K_L / Q8_0 mmproj 测试中，1521 token 热启动编码从 1669 降至 1095 毫秒；该结果仅适用于所测条件，CPU 对照误差并非零。代码 MIT，模型权重许可另核。",
      "meta": [
        "Intel B70 / SYCL",
        "特定样例 1.52×",
        "模型许可另核"
      ],
      "source": "https://github.com/ggml-org/llama.cpp/pull/32109"
    },
    {
      "category": "本地 LLM 推理服务 / 容错",
      "level": "NOV 15 MAIN · 北京时间",
      "title": "llama-server 修复非法语法参数导致进程退出",
      "summary": "无效 grammar_triggers 类型改为返回 HTTP 400。",
      "why": "适合自行部署推理 API 的开发者；作者复现单个错误请求让服务 abort，并增加回归测试。需更新到包含该修复的构建，不应视为替代认证和输入防护。",
      "meta": [
        "API 容错",
        "错误请求返回 400",
        "需更新构建"
      ],
      "source": "https://github.com/ggml-org/llama.cpp/pull/31478"
    },
    {
      "category": "本地 LLM 推理服务 / 连接复用",
      "level": "NOV 15 MAIN · 北京时间",
      "title": "llama-server 修复流式响应连接复用",
      "summary": "修正最后一个流式块的成功标志，避免成功响应后误关连接。",
      "why": "对高频调用本地推理服务有实际意义；这是连接生命周期修复，未提供吞吐基准，也不代表所有代理或客户端已验证。",
      "meta": [
        "流式响应 / HTTP",
        "未提供吞吐基准",
        "代码已合入"
      ],
      "source": "https://github.com/ggml-org/llama.cpp/pull/30492"
    }
  ],
  "deepDive": {
    "title": "把服务端稳定性纳入本地部署评测",
    "text": "推理服务不仅要关注 tokens/s：非法请求应返回可处理的错误，流式连接应按协议复用。建议升级后在隔离环境重放异常输入及连续流式请求，分别观察 HTTP 状态、服务健康和连接行为；单项修复不能替代权限与网络隔离。",
    "source": "https://github.com/ggml-org/llama.cpp/pull/31478"
  },
  "noise": "判断：单项图像编码基准加速不等于端到端多模态应用同幅提速，模型加载和文本生成可能仍是瓶颈。"
},
  {
  "date": "2026-11-14",
  "label": "NOV 14",
  "pulse": "暂停后今日恢复：关注图像推理、Gowin 位流反解和机器人仿真；10 条技术信号、3 项趣味发现。11 月 11–13 日按约定未补报，近期进展标明日期。",
  "metrics": [
    {
      "value": "13",
      "label": "今日条目"
    },
    {
      "value": "8",
      "label": "本地可部署"
    },
    {
      "value": "2",
      "label": "具身进展"
    },
    {
      "value": "2",
      "label": "FPGA / EDA"
    }
  ],
  "items": [
    {
      "category": "图像生成 / CUDA 注意力优化",
      "level": "NOV 14 MAIN · 北京时间",
      "title": "stable-diffusion.cpp 优化 MOSS-Image CUDA 推理",
      "summary": "02:16 合入注意力、缓存和 INT8 相关优化。",
      "why": "作者 Windows / RTX 4090 24GB、1024²、20 步、CPU offload 的单提示词五次交替测试中，采样 2.31→2.84 it/s；不等于完整生成耗时减少同等比例。没有峰值显存或其他 GPU 数据；代码 MIT，原始 MOSS SFT 权重 Apache-2.0，量化及编码器许可另核。",
      "meta": [
        "RTX 4090 · INT8 ConvRot",
        "采样 2.31→2.84 it/s",
        "非完整出图速度"
      ],
      "source": "https://github.com/leejet/stable-diffusion.cpp/pull/2346"
    },
    {
      "category": "图像生成 / GGUF 视觉条件",
      "level": "NOV 14 MAIN · 北京时间",
      "title": "InvokeAI 为 Krea-2 GGUF 编码器增加参考图支持",
      "summary": "09:12 合入：量化 Qwen3-VL 4B 编码器可结合匹配视觉塔处理姿态、深度等编辑参考图。",
      "why": "需要单独约 0.8GB 的 4B mmproj，且视觉塔和编码器在同一设备。作者 RTX 4090、1024²、10 步、OpenPose 三个种子约 20 秒/张；AMD 仅做有限兼容测试。Krea 2 Community License，量化文件另核；主干未本机复现。",
      "meta": [
        "GGUF / OpenPose 参考图",
        "视觉塔约 0.8 GB · 同设备",
        "4090 单例 · 许可另核"
      ],
      "source": "https://github.com/invoke-ai/InvokeAI/pull/10244"
    },
    {
      "category": "视频超分 / 静帧复用",
      "level": "NOV 13 MAIN · 非今日发布",
      "title": "AnimeJaNai 离线编码支持近似静帧复用",
      "summary": "11 月 13 日合入静帧检测及 Windows DirectML 支持，在近似静止画面复用上一帧超分结果。",
      "why": "作者 RTX 5090 推理受限样例快 24–31%，编码器成为瓶颈时无明显变化；Intel UHD 770 两段测试快 12% / 26%。缓慢运动或轻微变化可能误复用，RIFE 与时序超分链跳过；这不是实时播放器更新，代码和模型许可需核查。",
      "meta": [
        "离线编码 / Windows DirectML",
        "特定样例加速 · 非逐帧保证",
        "缓慢运动可能误复用"
      ],
      "source": "https://github.com/the-database/animejanai-inference/pull/76",
      "playUrl": "https://github.com/the-database/animejanai-inference/pull/77",
      "playLabel": "DirectML 后续 ↗"
    },
    {
      "category": "FPGA / Verilator 线程调度",
      "level": "NOV 14 MAIN · 北京时间",
      "title": "Verilator 修正多线程任务成本估算",
      "summary": "03:22 合入：调整仿真线程调度中的任务成本估算。",
      "why": "作者在 XiangShan、8 线程 cmark 测试中报告五次中位 1.27→2.26 kHz；CPU 型号未注明，单线程和其他所测核心无变化。仅为特定仿真基准，不是 FPGA 实板频率；主干代码、本机未运行。",
      "meta": [
        "XiangShan / 8 线程",
        "特定仿真基准 1.27→2.26 kHz",
        "CPU 型号未注明"
      ],
      "source": "https://github.com/verilator/verilator/pull/9145"
    },
    {
      "category": "FPGA / Gowin 位流反解",
      "level": "NOV 12 MAIN · 非今日发布",
      "title": "Apycula 修复 Gowin 进位链位流反解",
      "summary": "11 月 12 日 04:12 合入 RAW_ALU_LUT 等进位链的反解修正。",
      "why": "作者比较 GW1N-9C 和 GW2A-18C 的 50 份随机设计位流，最小例经 Yosys SAT 验证；GW5A 未测，其他连线反解问题仍存在。影响 gowin_unpack 生成的网表，不说明原位流或板卡输出出错；MIT 主干，未实板验证。",
      "meta": [
        "GW1N-9C / GW2A-18C",
        "50 份位流 · 最小例 SAT",
        "GW5A 未测 · 连线缺口仍在"
      ],
      "source": "https://github.com/YosysHQ/apicula/pull/595"
    },
    {
      "category": "具身智能 / 视频动作策略",
      "level": "NOV 11 MAIN · 非今日发布",
      "title": "LeRobot 接入 Praxis-1 策略调用",
      "summary": "11 月 11 日 22:56 合入已有视频—动作模型的新适配路径，提供 DROID、YAM 与基础检查点。",
      "why": "作者在 MuJoCo droid_guard 仿真报告 54/56，不能当成新实机结果；PR 列单卡推理约需 80 GB 显存、DROID 权重约 54 GB，全量微调至少 4×80 GB。Mac 小模型测试 101 通过、6 跳过，全套未跑；代码与各权重、数据许可需分别核对。",
      "meta": [
        "MuJoCo 仿真 54/56",
        "单卡推理约 80 GB 显存",
        "无新增实机验证"
      ],
      "source": "https://github.com/huggingface/lerobot/pull/5321"
    },
    {
      "category": "具身智能 / CPU 物理仿真",
      "level": "NOV 11 MAIN · 非今日发布",
      "title": "Isaac Lab 增加 Newton 的 CPU 物理步捕获",
      "summary": "11 月 11 日 20:50 合入，针对可捕获 CPU 物理步骤减少执行开销。",
      "why": "作者 i9-14900K、Linux、单环境 Cartpole 的单次零动作测试 4.18→0.33 ms；4096 环境 19.6→16.5 ms。部分求解器不支持 CPU 捕获，Torch 或 host 回调可能只执行一次；属于仿真单例，不是实机或视觉全链路加速。与 11 月 10 日 CUDA 捕获优化是不同路径。",
      "meta": [
        "i9-14900K / CPU 仿真",
        "单环境 4.18→0.33 ms",
        "回调与求解器有限制"
      ],
      "source": "https://github.com/isaac-sim/IsaacLab/pull/8959",
      "playUrl": "https://github.com/isaac-sim/IsaacLab/pull/9013",
      "playLabel": "CPU 捕获后续修复 ↗"
    },
    {
      "category": "多模态推理服务 / 缓存键隔离",
      "level": "NOV 14 MAIN · 北京时间",
      "title": "vLLM 区分调用方 UUID 与内容摘要缓存键",
      "summary": "04:06 合入：为两类键添加不同前缀，防止它们意外或恶意碰撞。",
      "why": "作者说明旧逻辑中可预测的内容摘要可能被调用方 UUID 冒充，影响后续多模态缓存；新增相关回归，原始处理输出不因前缀而改变。适合部署多用户视觉模型服务的开发者；该主干修复不代表全部缓存或权限问题均已解决，需核对部署版本。",
      "meta": [
        "多模态处理 / 编码器缓存",
        "内容键与 UUID 分域",
        "主干 · 多用户服务"
      ],
      "source": "https://github.com/vllm-project/vllm/pull/66473"
    },
    {
      "category": "本地 LLM 工具调用 / JSON Schema",
      "level": "NOV 14 MAIN · 北京时间",
      "title": "Ollama 保留工具参数中更多 JSON Schema 字段",
      "summary": "08:00 合入：保留此前结构体未建模的参数字段，例如 default 和 minimum。",
      "why": "适合构建本地工具调用或代理服务的人；新增读写逻辑让字段经过服务端转发时不再被静默丢弃。保留字段不保证模型一定遵守约束；主干更新，需查看发行版本及所用模型支持。",
      "meta": [
        "Ollama / 工具调用",
        "保留额外 JSON Schema 字段",
        "不保证模型遵循约束"
      ],
      "source": "https://github.com/ollama/ollama/pull/19686"
    },
    {
      "category": "编码 Agent / MCP 工作区隔离",
      "level": "NOV 14 MAIN · 北京时间",
      "title": "Codex 为共享 MCP 服务增加进程局部启动目录",
      "summary": "09:55 合入：在指定功能开启时，为本地 MCP 服务配置进程局部启动目录。",
      "why": "直接 MCP 工具调用使用线程对应的沙箱状态，并移除调用方伪造的相关元数据；作者加入功能开关、可执行文件匹配及沙箱目录回归。仅支持相关条件和具备对应能力的服务，不能视为通用安全审计；需核对本地版本。",
      "meta": [
        "MCP / 工作区启动目录",
        "线程沙箱状态",
        "主干 · 功能条件适用"
      ],
      "source": "https://github.com/openai/codex/pull/61444"
    },
    {
      "category": "平台解谜 / 多角色协作",
      "level": "趣味发现 · 非今日发布",
      "title": "Out of Context：让前一个小角色成为下一位的台阶",
      "summary": "建议 10–20 分钟：每个角色有 20 秒，时间结束后身体留下，可以作为台阶或压住按钮。",
      "why": "作者提供免费浏览器试玩，含前两章 14 关，电脑键盘或手机触控；作者称试玩无需账号，iOS 完整版另行付费。离线、存档和源码许可未核实；未实际试玩。",
      "meta": [
        "10–20 分钟 · 键盘 / 触屏",
        "免费试玩 14 关",
        "完整版另付费 · 许可未核"
      ],
      "source": "https://pequn.itch.io/out-of-context",
      "playUrl": "https://pequn.itch.io/out-of-context",
      "playLabel": "作者试玩页 ↗"
    },
    {
      "category": "城市建造 / 自动生长沙盒",
      "level": "趣味发现 · 非今日发布",
      "title": "AFK City：看城市自己生长，也能手动规划",
      "summary": "建议 10–20 分钟：划住宅、商业、工业和公园，观察城市、交通和昼夜变化。",
      "why": "官网称免费、无账号、无广告或内购；电脑与手机需 WebGL2。存档在浏览器，清除站点数据可能丢失；使用 Google Analytics，源码许可和离线未核实。本次未试玩。",
      "meta": [
        "10–20 分钟 · 电脑 / 手机",
        "免费免账号 · WebGL2",
        "本机存档 · 离线未核"
      ],
      "source": "https://afkcity.com/privacy.html",
      "playUrl": "https://afkcity.com/",
      "playLabel": "官方网页 ↗"
    },
    {
      "category": "浏览器游戏 / 七键音乐节奏",
      "level": "趣味发现 · 非今日发布",
      "title": "Bemuse：用键盘跟着音乐敲节拍",
      "summary": "建议 5–15 分钟：玩在线 BMS 谱面，也可拖入自己拥有的曲包。",
      "why": "项目推荐桌面 Chrome 与键盘；主程序 AGPL-3.0，子项目和曲目许可分别核对。在线曲库需联网，手机、账号、离线及存档未核实；未实际试玩。",
      "meta": [
        "5–15 分钟 · 桌面键盘",
        "主程序 AGPL-3.0",
        "曲目许可另核 · 在线曲库联网"
      ],
      "source": "https://github.com/bemusic/bemuse",
      "playUrl": "https://bemuse.ninja/",
      "playLabel": "官方游戏页 ↗"
    }
  ],
  "deepDive": {
    "title": "多模态缓存为什么要区分内容摘要和用户标识",
    "text": "vLLM 的多模态处理与编码器缓存原先把内容摘要和调用方指定的 UUID 放在相同字符串空间。如果调用方能预测目标内容摘要并将其当作 UUID，可能让不同请求共享错误的缓存键。此次修复给两类来源分别加上前缀，保持下游把键当作不透明字符串的设计，并新增回归。它针对特定缓存碰撞路径，不能推断所有多用户隔离问题已经解决；已部署服务应核对版本、访问边界和上游发布说明。本机未复现。",
    "source": "https://github.com/vllm-project/vllm/pull/66473"
  },
  "noise": "判断而非事实：机器人策略在仿真闭环完成任务，不等于同样表现已在实体机器人验证；平台、传感器、显存、数据许可和真实成功率仍需分别核对。"
},
  {
  "date": "2026-11-13",
  "label": "NOV 13",
  "pulse": "回溯补报：机器人小型平台支持、视频超分及生成推理优化值得关注。",
  "items": [
    {
      "category": "具身智能 / 机器人策略",
      "level": "回溯补报 · 北京时间",
      "title": "Praxis-1 增加 SO-100 / SO-101 支持",
      "summary": "适配单或双摄像头与关节输入。",
      "why": "适合机器人策略实验；权重需申请，NVFP4 专家权重及编码器约 23.5GB，不含激活。1425 项 CPU 假机器人测试通过，不代表真机成功率。",
      "meta": [
        "真机效果未验证",
        "权重申请 / 显存门槛高"
      ],
      "source": "https://github.com/runwayml/praxis-1-oss/pull/22"
    },
    {
      "category": "视频超分 / 静帧复用",
      "level": "回溯补报 · 北京时间",
      "title": "AnimeJaNai 静帧复用与 DirectML",
      "summary": "离线视频处理中可复用近似静止帧的超分结果。",
      "why": "RTX 5090 推理受限例子快 24–31%，Intel UHD 770 两个例子快 12% / 26%；缓慢运动可能误判，RIFE 与时序超分链不适用。许可另核。",
      "meta": [
        "Windows / DirectML",
        "样例性能非普遍保证"
      ],
      "source": "https://github.com/the-database/animejanai-inference/pull/76"
    },
    {
      "category": "视频生成 / INT8 加速",
      "level": "回溯补报 · 北京时间",
      "title": "Unsloth 融合旋转编码与量化矩阵计算",
      "summary": "LTX 视频推理增加 INT8 融合路径。",
      "why": "Colab L4 的特定 LTX-2.5 测试 59.6→56.0 秒；输出不逐位相同，其他视频模型尚无端到端验证，模型许可需另核。",
      "meta": [
        "L4 单例",
        "需核对模型许可"
      ],
      "source": "https://github.com/unslothai/unsloth/pull/17680"
    },
    {
      "category": "机器人仿真 / CPU 图捕获",
      "level": "回溯补报 · 北京时间",
      "title": "Isaac Lab 修复 CPU 图捕获执行",
      "summary": "修正执行器目标写入，跟进 11 月 11 日 CPU 图捕获改动。",
      "why": "适合大规模仿真开发；这是仿真计算修正，不能当作实体机器人效果。",
      "meta": [
        "仿真 · 非真机"
      ],
      "source": "https://github.com/isaac-sim/IsaacLab/pull/9013"
    }
  ],
  "deepDive": {
    "title": "Praxis-1 上小型机械臂：先核对权重和算力",
    "text": "代码新增 SO-100/SO-101 输入适配，使低成本硬件成为可尝试的平台；但大模型权重、GPU 显存、摄像头配置与实体评估仍是门槛。建议先申请权重并运行假机器人测试，再核对电机、相机与安全限位后尝试真机。",
    "source": "https://github.com/runwayml/praxis-1-oss/pull/22"
  },
  "noise": "判断：低成本机械臂支持不等于低成本端侧部署；硬件价格之外仍要计入 GPU 和采集成本。",
  "metrics": [
    {
      "value": "4",
      "label": "今日条目"
    },
    {
      "value": "回溯",
      "label": "资料性质"
    }
  ]
},
  {
  "date": "2026-11-12",
  "label": "NOV 12",
  "pulse": "回溯补报：开源综合工具发版，同时图像和视频生成更关注内存占用。",
  "items": [
    {
      "category": "FPGA / 开源综合",
      "level": "回溯补报 · 北京时间",
      "title": "Yosys v0.71 正式发布",
      "summary": "综合工具发布新版本，包含 ECP5 abc9 与综合前端相关更新。",
      "why": "适合 FPGA 工具链维护者；实验性 read_slang / Verific 目标与器件选项及插件兼容性需按自身流程验证。",
      "meta": [
        "开源综合 / ECP5",
        "插件兼容性需检查"
      ],
      "source": "https://github.com/YosysHQ/yosys/releases/tag/v0.71"
    },
    {
      "category": "视频生成 / 系统内存优化",
      "level": "回溯补报 · 北京时间",
      "title": "InvokeAI 修复 Wan 2.2 系统内存占用",
      "summary": "Windows A14B INT8 实测降低了系统内存峰值。",
      "why": "作者 832×480、17 帧、8 步特定测试工作集峰值 29.7→16.2GB，三个种子 SHA 一致；这是系统内存而非显存，Linux / ROCm 未测。",
      "meta": [
        "Windows / Wan 2.2 INT8",
        "RAM 不是 VRAM"
      ],
      "source": "https://github.com/invoke-ai/InvokeAI/pull/10192"
    },
    {
      "category": "图像生成 / 本地推理",
      "level": "回溯补报 · 北京时间",
      "title": "stable-diffusion.cpp 使用较小 H3 编码器",
      "summary": "实验性替换 H3-image 视觉语言文本编码器。",
      "why": "作者比较约 18GB Q4 文件与约 5GB INT8 文件；Radeon 780M 特定 1024² 测试约 179 秒、参数内存 26.1GB，不能视为最低门槛。权重许可另核。",
      "meta": [
        "780M 单例",
        "模型许可另核"
      ],
      "source": "https://github.com/leejet/stable-diffusion.cpp/pull/2337"
    },
    {
      "category": "机器人遥操作 / Unitree G1",
      "level": "回溯补报 · 北京时间",
      "title": "LeRobot 修复 G1 遥操作输入",
      "summary": "区分无线控制器与外骨骼输入并调整数据结构。",
      "why": "适合 G1 遥操作开发；自动化测试使用部分 SDK 桩，不证明真实机器人完成任务；现有数据管线注意兼容。",
      "meta": [
        "Unitree G1",
        "测试非真机验证"
      ],
      "source": "https://github.com/huggingface/lerobot/pull/4990"
    },
    {
      "category": "图像生成 / DirectML 后端",
      "level": "回溯补报 · 北京时间",
      "title": "ComfyUI 主干移除 DirectML",
      "summary": "维护者在主干移除过时 DirectML 后端。",
      "why": "Windows AMD / Intel 用户升级或自行构建前应检查后端；此变化不代表所有 Windows 支持或已发布旧版本失效。",
      "meta": [
        "主干变化",
        "现有版本不自动失效"
      ],
      "source": "https://github.com/Comfy-Org/ComfyUI/pull/17711"
    }
  ],
  "deepDive": {
    "title": "生成模型的系统内存与显存应分别看",
    "text": "Wan 修复针对系统内存缓存，特定测试输出保持一致；它不等于 GPU 显存同比下降。建议用相同工作流、分辨率和种子比较工作集、显存、耗时与输出，再决定升级。",
    "source": "https://github.com/invoke-ai/InvokeAI/pull/10192"
  },
  "noise": "判断：单个 GPU 的加速或内存数字不能直接推广到所有后端和模型。",
  "metrics": [
    {
      "value": "5",
      "label": "今日条目"
    },
    {
      "value": "回溯",
      "label": "资料性质"
    }
  ]
},
  {
  "date": "2026-11-11",
  "label": "NOV 11",
  "pulse": "回溯补报：机器人策略接入、仿真执行和 FPGA 时序数据各有进展。",
  "items": [
    {
      "category": "具身智能 / LeRobot 策略",
      "level": "回溯补报 · 北京时间",
      "title": "Praxis-1 接入 LeRobot",
      "summary": "增加 Praxis-1 适配与 DROID / YAM 工作流。",
      "why": "适合机器人训练研究；全量微调示例需要 4×80GB GPU，DROID 示例约 54GB，MuJoCo 测试是仿真而非实体结果。代码 Apache-2.0，权重及组件授权另核。",
      "meta": [
        "MuJoCo 仿真",
        "权重受限 / 高算力"
      ],
      "source": "https://github.com/huggingface/lerobot/pull/5321"
    },
    {
      "category": "FPGA / Gowin 时序解析",
      "level": "回溯补报 · 北京时间",
      "title": "Apicula 扩展 DSP 时序解析",
      "summary": "补充六组 DSP 时序数据并与 Gowin 厂商 SDF 对照。",
      "why": "适合开源 FPGA 工具链贡献者；nextpnr 尚未使用这些 DSP 组，GW5A 未包含，不能声称真实时序改善。",
      "meta": [
        "GW1N / GW2A",
        "未给出实板时序"
      ],
      "source": "https://github.com/YosysHQ/apicula/pull/599"
    },
    {
      "category": "机器人仿真 / CPU 图捕获",
      "level": "回溯补报 · 北京时间",
      "title": "Isaac Lab 增加 Newton CPU 图捕获",
      "summary": "通过捕获计算图减少 CPU 仿真重复调度开销。",
      "why": "作者 i9-14900K 的 Cartpole 单环境例子 4.18→0.33ms，4096 环境 19.6→16.5ms；部分求解器不支持，回调语义需留意。该数据只适用于仿真。",
      "meta": [
        "i9-14900K 特定样例",
        "仿真 · 非真机"
      ],
      "source": "https://github.com/isaac-sim/IsaacLab/pull/8959"
    }
  ],
  "deepDive": {
    "title": "FPGA 时序数据从解析到可用还差一步",
    "text": "DSP 延迟数据与厂商 SDF 一致是建立开源时序模型的一步，但解析器与布局布线工具之间仍需要集成，再用具体器件和设计验证。建议先复现数据生成和对照，不要把解析成功当作满足时序。",
    "source": "https://github.com/YosysHQ/apicula/pull/599"
  },
  "noise": "判断：仿真基准加速并不自动意味着机器人的现实任务成功率提高。",
  "metrics": [
    {
      "value": "3",
      "label": "今日条目"
    },
    {
      "value": "回溯",
      "label": "资料性质"
    }
  ]
},
  {
  "date": "2026-11-10",
  "label": "NOV 10",
  "pulse": "今日关注 3D 纹理工作流、开源 HDL 工具正确性和机器人仿真效率：9 条技术信号、3 项趣味发现；仿真研究不计入本地工具数。",
  "metrics": [
    {
      "value": "12",
      "label": "今日条目"
    },
    {
      "value": "8",
      "label": "本地可部署"
    },
    {
      "value": "1",
      "label": "具身进展"
    },
    {
      "value": "3",
      "label": "FPGA / EDA"
    }
  ],
  "items": [
    {
      "category": "图像生成 / 3D 纹理烘焙",
      "level": "NOV 10 MAIN · 北京时间",
      "title": "ComfyUI 接入 UltraTex 多视图纹理工作流",
      "summary": "07:55 合入：根据参考图、已有网格和多视图生成纹理并投射回 UV。",
      "why": "适合制作 3D 素材的人；这是原有 UltraTex 模型的新节点支持，并非新模型。PR 没有本地显存或耗时数据，原论文 H200 数据不能推断普通显卡能运行。项目代码 MIT，FLUX.2-klein-base-9B 底座为非商业许可；Comfy 权重下载可用性未核实，本机未运行。",
      "meta": [
        "已有网格 / 多视图 / UV",
        "底座有非商业许可",
        "无本地显存实测"
      ],
      "source": "https://github.com/Comfy-Org/ComfyUI/pull/17636",
      "playUrl": "https://github.com/yiboz2001/UltraTex",
      "playLabel": "原项目说明 ↗"
    },
    {
      "category": "视觉理解 / 检测与分割",
      "level": "NOV 10 MAIN · 北京时间",
      "title": "ComfyUI 接入 WeVisOne-VL 检测与分割节点",
      "summary": "04:17 合入 2B / 4B 视觉模型节点，可按文本指定检测框、mask 与关键点。",
      "why": "适合作为图像生成工作流前处理；这是已有模型的节点集成，不是新模型发布。腾讯原始 4B 模型卡标 Apache-2.0，对遮挡、透明物体和提示敏感；该路径只支持单轮图片，PR 没有显存或速度测试，Comfy 权重下载未核实。",
      "meta": [
        "检测 / 分割 / 关键点",
        "单轮图片 · 遮挡与透明物体受限",
        "原始模型 Apache-2.0"
      ],
      "source": "https://github.com/Comfy-Org/ComfyUI/pull/17632",
      "playUrl": "https://huggingface.co/tencent/WeVisOne-VL-4B",
      "playLabel": "原始模型卡 ↗"
    },
    {
      "category": "FPGA / ECP5 综合正确性",
      "level": "NOV 10 MAIN · 北京时间",
      "title": "Yosys 修复 abc9 未连接输入的错误常量",
      "summary": "03:18 合入：调整 box 模块未驱动输入的处理，避免错误引入常量 0。",
      "why": "原复现使用 Linux、OSS CAD Suite 与 Lattice ECP5-85K CABGA381，synth_ecp5 后在 nextpnr 遇到触发器打包内部检查失败；新 PR 添加较小 whitebox 回归。ISC 代码，未提供实板时序、资源或本机验证。",
      "meta": [
        "ECP5-85K · abc9",
        "未驱动输入 / 综合正确性",
        "最小回归 · 非上板验证"
      ],
      "source": "https://github.com/YosysHQ/yosys/pull/6473",
      "playUrl": "https://github.com/YosysHQ/yosys/issues/6466",
      "playLabel": "器件与原始复现 ↗"
    },
    {
      "category": "FPGA / Windows DPI 构建",
      "level": "NOV 10 MAIN · 北京时间",
      "title": "Verilator 修复 Windows DPI 的导入导出声明",
      "summary": "07:08 合入，修正 SystemVerilog DPI 函数被错误标记为 dllimport。",
      "why": "作者在 MSVC 14.44 /W3 和 clang 23 对单个生成文件测试，相关诊断由 72 条减少 66 条；这是接口构建修复，不是完整工程验证或 FPGA 上板结果。LGPL-3.0 / Artistic-2.0，主干需自行构建。",
      "meta": [
        "Windows / SystemVerilog DPI",
        "单文件编译测试",
        "非完整工程或上板"
      ],
      "source": "https://github.com/verilator/verilator/pull/9104"
    },
    {
      "category": "FPGA / Gowin PLL 约束",
      "level": "NOV 10 MAIN · 北京时间",
      "title": "Apycula 修复静态 PLL 范围检查被跳过",
      "summary": "03:53 合入：修正字符串 FALSE 被视为真值，恢复静态 CLKOUT、PFD 和 VCO 范围检查。",
      "why": "作者运行 13 个示例，包括 Tang Nano 9K / 20K / 4K；9K 的非法分频例此前可打包，现在会报 VCO 超范围。动态分频仍跳过静态检查，未实板测试；Tang Console 60K 的数据库 CI 问题在基线已存在。这是继 11 月 6 日 GW5AT-60B 支持后的不同正确性修复。",
      "meta": [
        "Gowin PLL / Tang Nano",
        "13 个示例 · 静态范围校验",
        "动态分频未覆盖 · 未实板"
      ],
      "source": "https://github.com/YosysHQ/apicula/pull/589"
    },
    {
      "category": "具身智能 / 物理仿真吞吐",
      "level": "NOV 10 MAIN · 北京时间",
      "title": "Isaac Lab 将部分动作处理纳入 Newton 物理步",
      "summary": "12:07 合入：符合 CUDA 图捕获条件时减少仿真逐步调用。",
      "why": "作者使用 RTX PRO 6000 Blackwell、4096 环境、1000 步，Franka reach 约 1.051M→1.078M 步/秒；这是仿真基准，不是实体机械臂表现。不可捕获动作或部分传感器更新条件下回退；Kit 专属测试未本地运行。代码 BSD-3-Clause，资产及依赖另核，无新权重或实机验证。",
      "meta": [
        "Newton / Franka reach 仿真",
        "RTX PRO 6000 · 4096 环境",
        "特定条件回退 · 无实机"
      ],
      "source": "https://github.com/isaac-sim/IsaacLab/pull/8928"
    },
    {
      "category": "LLM 推理服务 / FP16 专家缩放",
      "level": "NOV 10 MAIN · 北京时间",
      "title": "vLLM 修复部分 FP16 MoE 的专家输出缩放",
      "summary": "11:58 合入：将只适合某些模型的共享专家缩放改为按模型启用。",
      "why": "作者称旧逻辑可能让 FP16 GLM-4.7 输出退化，修复不改变 BF16 / FP32 及其他限定路径。作者提供 CPU 单元测试及 GPU CI 覆盖；代码 Apache-2.0、模型许可另核，主干不代表当前发行版已修复。",
      "meta": [
        "FP16 / MoE 专家缩放",
        "BF16 / FP32 路径未变",
        "主干 · 核对具体版本"
      ],
      "source": "https://github.com/vllm-project/vllm/pull/65842"
    },
    {
      "category": "编码 Agent / 中断恢复",
      "level": "NOV 10 MAIN · 北京时间",
      "title": "Codex 处理恢复历史中尚未完成的工具调用",
      "summary": "12:11 合入：分叉或恢复会话时，将历史中缺失结果的调用标识为中断。",
      "why": "作者增加带待处理 apply_patch 的分叉回归测试；这改善恢复记录的处理，不代表中断操作一定没有产生任何文件变更。主干更新，与昨日云会话消息去重是不同进展；需核对本地版本。",
      "meta": [
        "会话恢复 / 工具调用",
        "历史缺失结果标记中断",
        "实际文件状态仍需检查"
      ],
      "source": "https://github.com/openai/codex/pull/60519"
    },
    {
      "category": "编码 Agent / 沙箱启动",
      "level": "NOV 10 MAIN · 北京时间",
      "title": "Codex 将沙箱 CLI 接入共享沙箱管理器",
      "summary": "12:01 合入，统一准备权限配置、工作区根目录和受管理网络代理。",
      "why": "作者增加 macOS 网络代理及 Linux 路径测试，Windows 原生令牌沙箱要求会话启动器。适合关注编码工具隔离的人；并非安全审计或所有环境的隔离保证，主干需核对安装版本。",
      "meta": [
        "沙箱 / 工作区权限",
        "网络代理与路径测试",
        "非全面安全审计"
      ],
      "source": "https://github.com/openai/codex/pull/60517"
    },
    {
      "category": "浏览器游戏 / 双人平台解谜",
      "level": "趣味发现 · 非今日发布",
      "title": "Antipodes：上下两个世界互相帮忙",
      "summary": "建议 10–20 分钟：操控地面上下的伙伴，使用压力板、绳索和箱子过关。",
      "why": "作者页称免费，支持单人或两人同键盘，也可手机触控；源码许可、离线、账号与存档方式未核实。未实际试玩。",
      "meta": [
        "10–20 分钟 · 键盘 / 触控",
        "免费 · 单人或双人",
        "离线 / 许可未核实"
      ],
      "source": "https://erandel.com/antipodes",
      "playUrl": "https://erandel.itch.io/antipodes",
      "playLabel": "作者网页入口 ↗"
    },
    {
      "category": "物理解谜 / 颗粒分拣",
      "level": "趣味发现 · 非今日发布",
      "title": "Kornwerk：画滑槽把不同颗粒送到矿车",
      "summary": "建议 10–15 分钟：搭滑槽、传送带和筛网，分拣沙、碎石和金粒。",
      "why": "作者提供 15 关免费早期原型和每日谜题，支持桌面鼠标或手机触摸；账号、离线、存档和源码许可未核实。本次未试玩。",
      "meta": [
        "10–15 分钟 · 鼠标 / 触摸",
        "免费早期原型 · 15 关",
        "源码 / 离线未核实"
      ],
      "source": "https://mydani-games.itch.io/kornwerk",
      "playUrl": "https://mydani-games.itch.io/kornwerk",
      "playLabel": "作者试玩页 ↗"
    },
    {
      "category": "浏览器游戏 / 港口经营",
      "level": "趣味发现 · 非今日发布",
      "title": "Copper Harbor：给船只安排泊位与货物",
      "summary": "建议 10–20 分钟：安排靠泊、仓储和加工，在期限内完成合约。",
      "why": "官网称免费免注册，桌面鼠标；手机可横屏点按但文字较小。进度存在浏览器，清理数据可能丢失；离线与源码许可未核实，未实际试玩。",
      "meta": [
        "10–20 分钟 · 桌面鼠标",
        "免费免注册 · 手机横屏",
        "本机存档 · 离线未核实"
      ],
      "source": "https://fahagames.com/games/copper-harbor/",
      "playUrl": "https://fahagames.com/games/copper-harbor/",
      "playLabel": "官方游戏页 ↗"
    }
  ],
  "deepDive": {
    "title": "abc9 中未连接输入为什么影响 FPGA 综合",
    "text": "Yosys 此次修复针对 abc9 / abc_new 处理 box 模块时未驱动输入被错误引入常量 0 的情况。原始复现是一段两级异步复位同步器，使用 ECP5-85K CABGA381、Linux 和 OSS CAD Suite；synth_ecp5 后 nextpnr 的 FF packing 内部检查失败。新改动让 techmap 清理未驱动输入，并附较小 whitebox 回归。建议先使用原 issue 的最小 Verilog 与工具版本重现，再对比修复后综合日志和 nextpnr 结果；不要把软件回归通过当作板级时序收敛或资源改进。本机未综合或烧板。",
    "source": "https://github.com/YosysHQ/yosys/pull/6473"
  },
  "noise": "判断而非事实：某个宽位运算微基准达到数倍加速，并不代表整套 RTL 仿真同样提速；位宽、X/Z 分布和其他仿真开销都影响结果。"
},
  {
  "date": "2026-11-09",
  "label": "NOV 09",
  "pulse": "今天关注点是 SeedVR2 新的本地运行路径、Wan 文本编码器量化，以及 VHDL 验证与机器人仿真正确性。8 条技术信号、3 项趣味发现；机器人仿真不计入本地工具数。",
  "metrics": [
    {
      "value": "11",
      "label": "今日条目"
    },
    {
      "value": "7",
      "label": "本地可部署"
    },
    {
      "value": "1",
      "label": "具身进展"
    },
    {
      "value": "2",
      "label": "FPGA / EDA"
    }
  ],
  "items": [
    {
      "category": "图像视频超分 / SeedVR2",
      "level": "NOV 09 MAIN · 北京时间",
      "title": "stable-diffusion.cpp 增加 SeedVR2 超分",
      "summary": "01:13 合入 3B / 7B 的图像与视频超分，支持时间分块。",
      "why": "这是 11 月 4 日 ComfyUI 显存调度及昨日 RelayVSR 之外的新运行路径。实验性接入需匹配 INT8 ConvRot 权重和 VAE，无需文本编码器；视频需有序帧，输出不复制音轨。作者测试 3B CUDA / CPU，7B 仅 CUDA 小输入；1728×960、5 帧块曾超过 24GB 显存，块边界可能可见。代码 MIT，原始 3B 权重 Apache-2.0，量化权重另核；无本机实测。",
      "meta": [
        "3B / 7B · 时间分块",
        "1728×960 五帧曾超过 24GB",
        "音轨另处理 · 实验性"
      ],
      "source": "https://github.com/leejet/stable-diffusion.cpp/pull/2300",
      "playUrl": "https://github.com/leejet/stable-diffusion.cpp/blob/master/docs/seedvr2.md",
      "playLabel": "官方运行说明 ↗"
    },
    {
      "category": "视频生成 / GGUF 文本编码器",
      "level": "NOV 09 MAIN · 北京时间",
      "title": "InvokeAI 支持 Wan 2.2 的 GGUF UMT5 编码器",
      "summary": "01:56 合入：修正旧版误识别，并支持压缩线性权重和 GGUF 内置 tokenizer。",
      "why": "适合需要节省文本编码器显存的本地视频生成用户。作者 RTX 4090 单例：Q8_0 编码器约 6.9 GiB、Q4_K_M 约 4.8 GiB，BF16 对照约 10.8 GiB；只是编码器而非整套模型最低显存，Q4 条件向量偏差明显。已安装的旧条目需重新识别；主干功能，组件及权重许可分别核对。",
      "meta": [
        "RTX 4090 · 编码器单独计量",
        "Q8 6.9 GiB / Q4 4.8 GiB",
        "Q4 偏差明显 · 非整套门槛"
      ],
      "source": "https://github.com/invoke-ai/InvokeAI/pull/9967"
    },
    {
      "category": "VHDL / VPI 复合信号",
      "level": "NOV 08 MAIN · 非今日发布",
      "title": "GHDL 改进 VPI 对 record 字段的访问",
      "summary": "11 月 8 日 15:03 合入：可遍历和读写 VHDL record 信号、端口及嵌套字段，支持字段回调。",
      "why": "作者增加 vpi013 测试并报告小型 cocotb 示例；record 内数组与 record 数组仍跳过。适合编写 Python / VPI 验证接口的人；软件仿真功能，没有 FPGA 实板或时序数据。与 11 月 7 日 math_real 修复不同。",
      "meta": [
        "VHDL record / VPI / cocotb",
        "嵌套字段与回调",
        "数组场景仍不支持"
      ],
      "source": "https://github.com/ghdl/ghdl/pull/3477"
    },
    {
      "category": "FPGA / SDF 时间单位",
      "level": "NOV 09 MAIN · 北京时间",
      "title": "Icarus Verilog 修复跨时间单位 SDF 回注",
      "summary": "00:13 合入：修正混合模块时间单位时 INTERCONNECT 延迟的缩放。",
      "why": "作者示例中 7 ps 曾被错误解释为 7 ns；Linux amd64 的 13 项标量测试通过。完整测试中候选和基线均有 libbzip2 环境失败，不能说全套通过；GPL 主干更新，不是板级时序测试。不同于昨日条件 SDF 匹配。",
      "meta": [
        "SDF INTERCONNECT / 时间单位",
        "13 项标量测试通过",
        "全套测试存在环境失败"
      ],
      "source": "https://github.com/steveicarus/iverilog/pull/1720"
    },
    {
      "category": "具身智能 / 仿真相机几何",
      "level": "NOV 09 MAIN · 北京时间",
      "title": "Isaac Lab 修复相机坐标变换舍入问题",
      "summary": "03:47 合入：改用确定性列重排，避免 TF32 舍入破坏旋转矩阵正交性。",
      "why": "针对 RayCasterCamera 仿真相机异常读数；作者报告 CPU 数学测试 122 通过、3 跳过，原生 CUDA 验证仍待完成。没有新增实体机器人、数据或权重，也不是实机感知精度基准；代码 BSD-3-Clause。与 11 月 7 日动作裁剪修复不同。",
      "meta": [
        "RayCasterCamera · 仿真",
        "CPU 数学测试 122 通过",
        "CUDA / 实机未验证"
      ],
      "source": "https://github.com/isaac-sim/IsaacLab/pull/8925"
    },
    {
      "category": "本地 LLM 服务 / AMD 显存计量",
      "level": "NOV 09 MAIN · 北京时间",
      "title": "vLLM 修正部分 ROCm 独显的 KV 缓存预算",
      "summary": "04:39 合入：对未分区独显使用更精确的设备显存占用计数，避免可用空间被保守估计。",
      "why": "作者在 Radeon AI PRO R9700 32GB、Llama 3.1 8B 的单次测试中，KV 缓存 51,712→76,288 tokens；集显、分区 GPU 和无法核对 sysfs 的情况保持原路径。MI 系列、多 GPU 与推测解码未验证；这是特定服务配置非通用吞吐承诺。Apache-2.0，模型许可另核。",
      "meta": [
        "ROCm / R9700 32GB 单例",
        "KV 51,712 → 76,288 tokens",
        "集显与分区 GPU 不适用"
      ],
      "source": "https://github.com/vllm-project/vllm/pull/63401"
    },
    {
      "category": "编码 Agent / 云会话恢复",
      "level": "NOV 09 MAIN · 北京时间",
      "title": "Codex 防止恢复云会话时重复显示回复",
      "summary": "11:01 合入：根据会话轮次和消息 ID 去重历史回放后迟到的通知。",
      "why": "适合使用终端云会话的开发者；作者新增恢复与持续流式输出的回归测试。它针对界面重复呈现，不代表请求本身一定执行一次，也不替代权限隔离；主干变更需核对安装版本。",
      "meta": [
        "云会话 / TUI",
        "回放与通知去重",
        "主干 · 非执行次数保证"
      ],
      "source": "https://github.com/openai/codex/pull/60335"
    },
    {
      "category": "数据库内核 / Bloom 过滤器",
      "level": "NOV 09 MAIN · 北京时间",
      "title": "DuckDB 修复行号过滤时的哈希缓冲区越界",
      "summary": "03:52 合入：当行删除后选择向量仍指向原始范围时，Bloom 过滤器改用完整扫描宽度。",
      "why": "作者用 AddressSanitizer 复现越界，修复后针对性测试 18 项断言通过；较大测试组仍有一个在 ASan 内存限制下失败，不能称全套通过。属于主干数据处理正确性修复，用户应核对实际发行版本；不同于 11 月 6 日 WAL 检查点问题。",
      "meta": [
        "rowid / Bloom filter",
        "ASan 针对性回归",
        "大测试组存在内存限制失败"
      ],
      "source": "https://github.com/duckdb/duckdb/pull/28505"
    },
    {
      "category": "浏览器游戏 / 粒子探测放置",
      "level": "趣味发现 · 非今日发布",
      "title": "Particle Clicker：从点击探测器开始做科研",
      "summary": "建议 10–20 分钟：点击收集数据、招研究人员并解锁粒子发现。",
      "why": "CERN Webfest 项目，电脑鼠标；官方页面提示手机横屏。源码 MIT，第三方依赖另有许可；本机 localStorage 存档，清数据可能丢失。离线、收费及账号要求未核实，页面脚本未执行，本次未试玩。",
      "meta": [
        "10–20 分钟 · 鼠标 / 手机横屏",
        "源码 MIT · 本机存档",
        "离线 / 账号未核实"
      ],
      "source": "https://github.com/particle-clicker/particle-clicker",
      "playUrl": "https://particle-clicker.web.cern.ch/",
      "playLabel": "官方页面在线玩 ↗"
    },
    {
      "category": "浏览器游戏 / 光路解谜",
      "level": "趣味发现 · 非今日发布",
      "title": "Mirror Maze：旋转镜子把光送到目标",
      "summary": "建议 5–15 分钟：利用镜子、棱镜和滤色器调整光路及颜色。",
      "why": "官网称免费、无账号、无广告，支持电脑鼠标和手机触控；离线是作者说明，未实测。本地成绩可能随浏览器数据清除而丢失。源码公开但采用 PolyForm Noncommercial 1.0.0，限制商业用途；未试玩。",
      "meta": [
        "5–15 分钟 · 鼠标 / 触摸",
        "免费免账号 · 本地成绩",
        "源码公开 · 限非商业"
      ],
      "source": "https://github.com/N0zz/komyo.online",
      "playUrl": "https://komyo.online/games/mirror-maze/",
      "playLabel": "官方页面在线玩 ↗"
    },
    {
      "category": "浏览器游戏 / 物理路线解谜",
      "level": "趣味发现 · 非今日发布",
      "title": "Kinetile：用跳台和传送门规划小球路线",
      "summary": "建议 10–20 分钟：拖放箭头、跳台与传送门，让小球通过障碍。",
      "why": "作者网页试玩免费但目前仅前 14 关；完整游戏和售价尚未确认。支持桌面 Chrome、Brave、Firefox 的鼠标或手柄，手机浏览器不支持；进度在浏览器，清数据可能丢失。账号、离线、源码许可未核实，未试玩。",
      "meta": [
        "10–20 分钟 · 桌面鼠标 / 手柄",
        "免费试玩前 14 关",
        "手机不支持 · 完整售价待定"
      ],
      "source": "https://sochalewski.itch.io/kinetile",
      "playUrl": "https://sochalewski.itch.io/kinetile",
      "playLabel": "作者页面在线玩 ↗"
    }
  ],
  "deepDive": {
    "title": "SeedVR2 本地超分：时间分块与显存怎样权衡",
    "text": "stable-diffusion.cpp 新增 SeedVR2 3B / 7B 的实验性超分，支持单张图像及有序视频帧。需要匹配的模型和 VAE，不需要文本编码器；对视频使用时间分块，较大块可能需要更多显存，块边界也可能可见。作者报告 3B 测过 CUDA 与 CPU、7B 只测 CUDA 小输入；1728×960 输出、5 帧块曾超过 24GB 显存。这些是复现提示而非显存上限或速度承诺。先核对权重许可和官方命令，用短片及较小分块比较边界与细节，再按显存情况逐步调整；输出不保留音轨，需另行处理。本机未测试。",
    "source": "https://github.com/leejet/stable-diffusion.cpp/pull/2300"
  },
  "noise": "判断而非事实：量化编码器从 10.8 GiB 降到 4.8 GiB 不代表完整视频模型能在 4.8 GiB 显存运行；模型主体、VAE、缓存和中间张量均需另外预算，画质也要自己比较。"
},
  {
  "date": "2026-11-08",
  "label": "NOV 08",
  "pulse": "今天的信号集中在视频工作流的内存使用、开源 HDL 仿真正确性，以及可追溯的机器人仿真到实机数据。9 条技术信号、4 项趣味发现；具身项目不计入本地工具数。",
  "metrics": [
    {
      "value": "13",
      "label": "今日条目"
    },
    {
      "value": "8",
      "label": "本地可部署"
    },
    {
      "value": "1",
      "label": "具身进展"
    },
    {
      "value": "2",
      "label": "FPGA / EDA"
    }
  ],
  "items": [
    {
      "category": "视频处理 / 解码内存优化",
      "level": "NOV 08 MAIN · 北京时间",
      "title": "ComfyUI 减少视频解码时的帧复制",
      "summary": "08:50 合入：不再先保存完整帧列表再 stack，降低长视频解码物理内存峰值。",
      "why": "作者 CPU 测试 300 帧 1080p、7.46 GB float32 帧数据时，Windows 物理 RAM 额外峰值由约 2.0 倍降至 1.1 倍；Windows 虚拟内存提交仍约 2.1 倍，CUDA aimdo 路径未测。适合处理长片的工作流用户；不是显存或速度保证，主干未在本机复现。",
      "meta": [
        "300 帧 / 1080p · CPU 单例",
        "Windows 物理内存约 2.0× → 1.1×",
        "虚拟内存提交仍约 2.1×"
      ],
      "source": "https://github.com/Comfy-Org/ComfyUI/pull/17562"
    },
    {
      "category": "视频超分 / RelayVSR 本地推理",
      "level": "NOV 08 MAIN · 北京时间",
      "title": "stable-diffusion.cpp 增加 RelayVSR 命令行路径",
      "summary": "00:09 合入实验性 2× / 4× 视频超分 CLI、C API 与 CUDA 窗口注意力。",
      "why": "这是 11 月 6 日 ComfyUI 原生接入后的另一运行路径，不是新模型。需准备有序 RGB 帧、指定帧率并匹配倍数对应的模型与 decoder；输出不保留音轨，完整输入输出帧仍占主机内存。CUDA 融合路径要求算力 8.0+，其他后端回退；PR 未给速度或显存实测。代码 MIT，所列 Comfy-Org 权重页标 Apache-2.0。",
      "meta": [
        "CLI / C API · 2× / 4×",
        "输入输出帧占主机内存",
        "音轨需另行处理 · 主干"
      ],
      "source": "https://github.com/leejet/stable-diffusion.cpp/pull/2285",
      "playUrl": "https://huggingface.co/Comfy-Org/RelayVSR",
      "playLabel": "权重与许可 ↗"
    },
    {
      "category": "图像生成 / LoRA 强度正确性",
      "level": "NOV 08 MAIN · 北京时间",
      "title": "InvokeAI 修复 PEFT LoRA 保存的 alpha 被忽略",
      "summary": "01:46 合入，涉及 Z-Image、Qwen-Image 和 Anima 的适配器。",
      "why": "作者举例 rank 16、alpha 1 时旧逻辑可能将更新放大 16 倍。Windows CPU 上相关套件 450 通过、4 个 GPU 测试跳过；未做完整 GPU 生图。受影响旧工作流升级后风格强度可能变化，适合先对照固定种子；代码 Apache-2.0，模型许可另核。",
      "meta": [
        "PEFT LoRA / alpha",
        "CPU 回归 · 未做 GPU 生图",
        "旧工作流效果可能变化"
      ],
      "source": "https://github.com/invoke-ai/InvokeAI/pull/10156"
    },
    {
      "category": "FPGA / SystemVerilog 仿真正确性",
      "level": "NOV 08 MAIN · 北京时间",
      "title": "Verilator 修复宽数组反向索引的整体复制",
      "summary": "04:56 合入：元素宽度超过 64 位、源和目标 unpacked array 索引方向相反时，整体复制可能未更新目标。",
      "why": "适合用 SystemVerilog 仿真宽数组的验证工程师。问题涉及 -fno-slice 或超过切片阈值的路径，作者增加回归；这是 CPU 仿真修复，不是 FPGA 频率或板级测试。代码 LGPL-3.0 / Artistic-2.0，主干版本。",
      "meta": [
        "宽于 64 位 / unpacked array",
        "索引方向相反",
        "仿真正确性 · 非板级验证"
      ],
      "source": "https://github.com/verilator/verilator/pull/9075"
    },
    {
      "category": "FPGA / SDF 后仿真",
      "level": "NOV 08 MAIN · 北京时间",
      "title": "Icarus Verilog 增加部分条件 SDF 延迟匹配",
      "summary": "07:09 合入：支持局部 1 位信号比较与有序 && 条件的部分路径延迟。",
      "why": "作者的示例输入在 100ps 上升，旧行为 101ps 输出，新行为按 SDF 3ps 路径在 103ps 输出，新增 6 项回归。仅覆盖受限条件；或运算、层级与向量等仍不支持。GPL 代码，主干未本机复现，不代表全部门级时序场景可用。",
      "meta": [
        "SDF / 门级时序仿真",
        "受限的 1 位条件与 &&",
        "不支持全部条件表达式"
      ],
      "source": "https://github.com/steveicarus/iverilog/pull/1718"
    },
    {
      "category": "具身智能 / 合成数据与零样本迁移",
      "level": "NOV 06 · 非今日发布",
      "title": "ToyBlocks 用仿真生成积木操作演示",
      "summary": "AllenAI 发布使用 Isaac Lab 特权状态、RL 技能和任务规划生成积木操作演示的方法与数据。",
      "why": "数据卡称 85,336 段仿真演示、约 1600 小时，代码 Apache-2.0、数据 ODC-BY；训练数据及素材条款需另核。作者在真实 Franka FR3、Robotiq 夹爪、前置 ZED 和腕部 ZED Mini 上验证，特定简单任务仿真 111/200、实机 15/30；小样本不能证明普遍泛化。公开代码、数据和权重；GPU 门槛与硬件成本未确认。 官方要求 Linux、NVIDIA GPU、Isaac Sim 5.1；实机策略运行代码和系统辨识指南仍待发布，因此尚不能完整复现实机流程。",
      "meta": [
        "Franka FR3 · 双相机 · 实机 15/30",
        "仿真数据 85,336 段",
        "零样本迁移 · 限定任务"
      ],
      "source": "https://huggingface.co/blog/allenai/toyblocks",
      "playUrl": "https://github.com/allenai/ToyBlocks",
      "playLabel": "代码与复现说明 ↗"
    },
    {
      "category": "本地 LLM 推理 / Windows Hexagon",
      "level": "NOV 08 MAIN · 北京时间",
      "title": "llama.cpp 改进 Windows 上 Hexagon 库加载",
      "summary": "08:25 合入：优先通过绝对路径查找 libhtp，并支持长路径和非 ASCII 安装目录。",
      "why": "适合在 Windows 高通设备上自行构建本地推理的用户；这是昨日 Hexagon 算子融合之外的安装兼容性进展。PR 未给硬件覆盖、性能或完整安装测试数据；MIT 代码，仍需匹配硬件、后端和模型许可。",
      "meta": [
        "Windows / Hexagon",
        "长路径与非 ASCII 目录",
        "主干 · 未给性能数据"
      ],
      "source": "https://github.com/ggml-org/llama.cpp/pull/31781"
    },
    {
      "category": "编码 Agent / 侧边会话恢复",
      "level": "NOV 08 MAIN · 北京时间",
      "title": "Codex 为本地工作区侧边会话增加持久化",
      "summary": "01:31 合入：在支持本地历史的工作区中保存侧边会话，并可重启后重新打开。",
      "why": "适合在终端中处理并行任务的用户；新增关闭标签操作，涉及停止任务、丢失未发送输入或临时历史时显示确认。作者提供重开与关闭回归测试；功能位于主干，现有安装版本是否包含需核对，不代表权限隔离变化。",
      "meta": [
        "终端侧边会话 / 本地历史",
        "关闭前保护未发送输入",
        "主干 · 版本需核对"
      ],
      "source": "https://github.com/openai/codex/pull/60152"
    },
    {
      "category": "Python 工具链 / 依赖约束解析",
      "level": "NOV 08 MAIN · 北京时间",
      "title": "uv 修复约束中负向 extra 标记被忽略",
      "summary": "09:33 合入：约束条件中的 extra 不等式现在参与依赖解析。",
      "why": "作者指出旧行为可能产生与 pyproject.toml 要求不一致的锁文件，并增加回归。适合维护可选依赖与锁文件的 Python 开发者；这是主干修复，具体影响取决于依赖配置，升级后宜检查锁文件差异。",
      "meta": [
        "依赖约束 / extra 标记",
        "锁文件正确性",
        "主干 · 检查升级差异"
      ],
      "source": "https://github.com/astral-sh/uv/pull/23144"
    },
    {
      "category": "浏览器解谜 / 三维数字配对",
      "level": "趣味发现 · 非今日发布",
      "title": "Zuzzle3D：旋转立方体配对数字",
      "summary": "建议 5–15 分钟：旋转立方体，把可连通的相同数字或总和为 10 的数字配对清空。",
      "why": "官网称免费免账号、电脑和手机可玩，需 WebGL；PWA 离线是作者说明，未实测。存档在本机，清除浏览器数据可能丢失；源码与许可未核实，本次未试玩。",
      "meta": [
        "5–15 分钟 · 电脑 / 手机",
        "免费免账号 · WebGL",
        "源码与离线未核实"
      ],
      "source": "https://zuzzle3d.mikepenz.dev/",
      "playUrl": "https://zuzzle3d.mikepenz.dev/play.html",
      "playLabel": "官方页面在线玩 ↗"
    },
    {
      "category": "浏览器游戏 / GitHub 仓库猜谜",
      "level": "趣味发现 · 非今日发布",
      "title": "Gitdle：从被遮住的 README 猜仓库",
      "summary": "建议 5–10 分钟：六次内猜出仓库，每次根据语言、星数范围和创建年份缩小范围。",
      "why": "官网说明免费、支持历史题，进度与连续天数保存在浏览器；读取 GitHub 数据需联网，清除站点数据可能丢失。账号要求、手机适配、源码和许可未核实；未实际试玩。",
      "meta": [
        "5–10 分钟 · 键盘输入",
        "免费 · 需要联网",
        "源码 / 账号要求未核实"
      ],
      "source": "https://gitdle.com/",
      "playUrl": "https://gitdle.com/",
      "playLabel": "官方页面在线玩 ↗"
    },
    {
      "category": "浏览器游戏 / 单键无尽跑酷",
      "level": "趣味发现 · 非今日发布",
      "title": "Keep Pace：短按跳，长按跳得更高",
      "summary": "建议 1–5 分钟：控制跳跃高度，连续避开障碍。",
      "why": "官网说明免费、无广告、无需账号；手机触屏、电脑空格 / W / 上方向键操作。局中不能暂停，也没有中途存档；源码许可和离线能力未核实，本次未试玩。",
      "meta": [
        "1–5 分钟 · 键盘 / 触屏",
        "免费免账号 · 无广告",
        "不能暂停 · 离线未实测"
      ],
      "source": "https://launchwaygames.com/keep-pace?lang=en",
      "playUrl": "https://launchwaygames.com/keep-pace?lang=en",
      "playLabel": "官方页面在线玩 ↗"
    },
    {
      "category": "浏览器游戏 / 卡通小镇与小游戏",
      "level": "趣味发现 · 非今日发布",
      "title": "Wobblewick：布置小屋并玩迷你游戏",
      "summary": "建议 10–20 分钟：浏览器版可以布置小屋、带小狗、乘车并玩小游戏。",
      "why": "官网称网页版本免费、免账号且无广告内购，支持鼠标、键盘与触控；进度在本机，清理浏览器数据可能丢失。另有独立 Roblox 版本，其账号与付费条件不同；网页源码许可与离线能力未核实，未试玩。",
      "meta": [
        "10–20 分钟 · 浏览器",
        "网页免费免账号",
        "本机存档 · 离线未核实"
      ],
      "source": "https://wobblewick.com/",
      "playUrl": "https://wobblewick.com/play/",
      "playLabel": "官方网页版本 ↗"
    }
  ],
  "deepDive": {
    "title": "ToyBlocks：从仿真积木演示到真实机械臂",
    "text": "ToyBlocks 在 Isaac Lab 中利用可访问的仿真特权状态、强化学习技能和任务规划生成积木操作轨迹，再以 LeRobot 格式提供训练数据。公开数据卡声称 85,336 段约 1600 小时的仿真演示；这些并非真实机器人采集。作者在 Franka FR3、Robotiq 夹爪、前置 ZED 与腕部 ZED Mini 上做零样本迁移，简单的字母朝上长程任务报告实机 15/30，仿真 111/200。受样本规模、任务和硬件限制，不应把这一结果视为通用实机能力。代码、数据与模型权重公开，但训练数据与场景素材存在各自许可；最低显存与硬件成本未核实。建议先阅读数据卡、评测协议及许可，再以仿真跑通单任务，最后才考虑匹配传感器和真实平台；本机未复现。 官方安装使用 Linux、NVIDIA GPU 和 Isaac Sim 5.1；实机策略代码及系统辨识指南仍待发布。",
    "source": "https://huggingface.co/blog/allenai/toyblocks"
  },
  "noise": "判断而非事实：机器人在一段积木演示中成功，并不能证明它对新物体、新相机和其他任务都稳定；应优先看任务定义、真实机器人次数和数据能否复现。"
},
  {
  "date": "2026-11-07",
  "label": "NOV 07",
  "pulse": "今天的重点是视觉工作流与端侧推理的工程细节：Vulkan INT4 生图、GHDL 常量计算及机器人仿真控制都有具体修正。8 条技术信号与 3 项趣味发现；机器人仿真不计入本地工具数。",
  "metrics": [
    {
      "value": "11",
      "label": "今日条目"
    },
    {
      "value": "7",
      "label": "本地可部署"
    },
    {
      "value": "1",
      "label": "具身进展"
    },
    {
      "value": "1",
      "label": "FPGA / EDA"
    }
  ],
  "items": [
    {
      "category": "图像生成 / INT4 Vulkan 推理",
      "level": "NOV 07 MAIN · 北京时间",
      "title": "stable-diffusion.cpp 将 INT4 加速扩展到 Vulkan",
      "summary": "00:58 合入 NVIDIA cooperative matrix 路径，支持符合条件的 W4A4 / W4A8 算子。",
      "why": "这是昨天 CUDA INT4 优化之后的不同后端进展。作者在 Windows、RTX 4090 24GB、CPU 卸载下，Krea2 512² 采样 2.113→7.855 it/s；同条件 INT8 为 9.224 it/s。仅是固定配置采样，不是完整出图时间；AMD 未测试，设备需支持相应 Vulkan 能力。代码 MIT，模型权重许可另核；本机未复现。",
      "meta": [
        "Vulkan · RTX 4090 单例",
        "INT4 不保证快于 INT8",
        "主干 · 权重许可另核"
      ],
      "source": "https://github.com/leejet/stable-diffusion.cpp/pull/2280"
    },
    {
      "category": "图像处理 / 拼块接缝修复",
      "level": "NOV 07 MAIN · 北京时间",
      "title": "InvokeAI 修复图像拼块的接缝寻路偏移",
      "summary": "06:30 合入：修正 Merge Tiles to Image 的 Seam 模式寻缝起点。",
      "why": "适合使用分块生成或放大工作流的人。作者用 8×64 重叠样本及横纵方向回归测试，整个 tiles 套件 48 项通过；这不是自然图片画质或速度基准。Apache-2.0，主干更新，尚需等待发行版本或自行构建。",
      "meta": [
        "图像拼块 / Seam 模式",
        "合成样本回归 · 非画质基准",
        "Apache-2.0 · 主干"
      ],
      "source": "https://github.com/invoke-ai/InvokeAI/pull/9602"
    },
    {
      "category": "本地图像生成 / ARM64 CUDA 安装",
      "level": "NOV 07 MAIN · 北京时间",
      "title": "InvokeAI 改进 Linux ARM64 CUDA 开发安装",
      "summary": "11:04 合入，让相应 ARM64 CUDA 安装获得匹配的 PyTorch 依赖。",
      "why": "作者在 NVIDIA GB10 Spark 识别 CUDA 并生成 256² 图片，46 项测试通过、2 项跳过；需兼容 CUDA 的 NVIDIA 设备及 R580+ 驱动，ARM64 xformers wheel 可能缺失。没有速度或最低显存数据，不能推广到所有 ARM 设备；代码 Apache-2.0，模型许可另核。",
      "meta": [
        "Linux ARM64 · NVIDIA GB10",
        "256² 冒烟测试",
        "主干 · 驱动和依赖需核对"
      ],
      "source": "https://github.com/invoke-ai/InvokeAI/pull/10188"
    },
    {
      "category": "VHDL / GHDL 静态常量计算",
      "level": "NOV 07 MAIN · 北京时间",
      "title": "GHDL 修复 math_real 双参数函数静态展开",
      "summary": "04:03 合入：修正静态展开时双参数 arctan 与 log 被误当成单参数的问题。",
      "why": "适合在 VHDL 中用常量函数生成参数的工程师。作者示例 arctan(1,0) 由约 0.785 修正为约 1.571，log(8,2) 由约 2.079 修正为 3；运行时原本正确，作者称 GCC 后端未复现。新增回归测试，属于主干修复，无 FPGA 板级资源或时序结果。",
      "meta": [
        "VHDL · ieee.math_real",
        "静态展开 / 常量计算",
        "GCC 后端未复现"
      ],
      "source": "https://github.com/ghdl/ghdl/pull/3476"
    },
    {
      "category": "具身智能 / 仿真控制器动作裁剪",
      "level": "NOV 07 MAIN · 北京时间",
      "title": "Isaac Lab 修复 IK 与 OSC 动作分量裁剪",
      "summary": "07:25 合入：按位置、旋转、力等动作分量匹配裁剪，避免错误使用关节索引或漏执行裁剪。",
      "why": "适合开发仿真机械臂控制器的人。作者在 stub 机械臂环境运行 19 项无 Kit 单元测试；未知名称和四元数分量裁剪会报错。未验证完整仿真控制器或实体机器人，不能视为实机安全验证；没有新权重、硬件成本或成功率数据。代码 BSD-3-Clause。",
      "meta": [
        "差分 IK / OSC · 仿真代码",
        "19 项 stub 测试",
        "无实体机器人验证"
      ],
      "source": "https://github.com/isaac-sim/IsaacLab/pull/8715"
    },
    {
      "category": "本地 LLM 推理 / Hexagon 算子融合",
      "level": "NOV 07 MAIN · 北京时间",
      "title": "llama.cpp 融合 Gemma 的后归一化残差加法",
      "summary": "08:07 合入，将 RMS_NORM、乘法与残差加法融合，减少一次独立算子调用与内存往返。",
      "why": "这是昨日 Hexagon 张量管理修复之外的新进展。作者在 SA8797 和 Gemma-4-E4B 四核心、2048 token 预填充下测得 5350→5634 token/s；Qwen3.5 等前归一化模型不触发。仅一款设备配置，不代表所有手机；MIT 代码，模型许可另查，需自行构建。",
      "meta": [
        "Hexagon · SA8797 单例",
        "Gemma 后归一化路径",
        "Qwen3.5 不触发"
      ],
      "source": "https://github.com/ggml-org/llama.cpp/pull/31822"
    },
    {
      "category": "LLM 推理服务 / CPU 推测解码",
      "level": "NOV 07 MAIN · 北京时间",
      "title": "vLLM 优化 CPU 上的 GDN 推测解码更新",
      "summary": "10:40 合入：调整计算分块与状态缓存，减少推测解码验证时的重复内存访问。",
      "why": "作者在 GCP c4-standard-48、23 线程、Qwen3.6-35B-A3B + DFlash2 单并发测试中，端到端吞吐 38.17→39.92 token/s；单算子改善更大但不能当成全链路加速。结果非逐位一致，依赖 CPU 指令和模型配置；Apache-2.0，模型许可及本机内存需求另核。",
      "meta": [
        "CPU · 23 线程云主机单例",
        "端到端 38.17→39.92 token/s",
        "主干 · 非逐位一致"
      ],
      "source": "https://github.com/vllm-project/vllm/pull/64829"
    },
    {
      "category": "编码 Agent / 本地模型路由",
      "level": "NOV 07 MAIN · 北京时间",
      "title": "Ollama 修复启动 Claude Code 时的模型路由",
      "summary": "10:28 合入：避免继承的 provider 设置将请求导向意外的服务，并在云模型退役时返回服务器错误。",
      "why": "适合使用 ollama launch claude 的开发者；路由设置限定在子进程，保留已有配置和显式偏好。该改动不代表工具调用权限或数据隐私得到全面保证；属于主干，需核对安装版本与具体服务配置，本机未验证。",
      "meta": [
        "Ollama / Claude Code",
        "子进程路由 · 410 错误",
        "权限仍需自行配置"
      ],
      "source": "https://github.com/ollama/ollama/pull/19587"
    },
    {
      "category": "浏览器游戏 / 乐器即兴与节奏",
      "level": "趣味发现 · 非今日发布",
      "title": "Jam Jar：挑一支乐器，即兴叠出旋律",
      "summary": "建议 5–15 分钟：选调式后点击音符或录制循环，也可以跟随光点闯节奏关卡。",
      "why": "作者说明免费、无广告、无账号，支持鼠标、键盘和触摸；添加到主屏幕后可离线是作者说明，本次未测试。作品存浏览器，清理数据可能丢失；未找到源码或许可，未试玩。",
      "meta": [
        "5–15 分钟 · 键鼠 / 触摸",
        "免费免账号 · 本机存档",
        "源码未确认 · 离线未实测"
      ],
      "source": "https://gimblegaming.com/games/jam-jar/",
      "playUrl": "https://gimblegaming.com/play/jam-jar/",
      "playLabel": "官方页面在线玩 ↗"
    },
    {
      "category": "浏览器游戏 / 机器人废料生存",
      "level": "趣味发现 · 非今日发布",
      "title": "Junk Magnet：把废料吸成环绕机器人的武器",
      "summary": "建议 10–15 分钟：躲避敌人、捡废料自动发射，再选择升级继续生存。",
      "why": "官方说明免费无广告、无账号，电脑 WASD / 方向键或手机触控；进度存浏览器，清理数据可能丢失。原创代码和素材 MIT，第三方字体与音效许可另核；离线未确认，未试玩。",
      "meta": [
        "10–15 分钟 · 键盘 / 触摸",
        "免费免账号",
        "MIT · 第三方素材许可另核"
      ],
      "source": "https://github.com/SafaElmali/junk-magnet",
      "playUrl": "https://playjunkmagnet.com/play/",
      "playLabel": "官方页面在线玩 ↗"
    },
    {
      "category": "浏览器游戏 / 复古分岔赛车",
      "level": "趣味发现 · 非今日发布",
      "title": "TEB RUN：开着复古跑车穿越分岔路",
      "summary": "建议 5–10 分钟：在限时内通过检查点，选择道路和背景音乐。",
      "why": "作者说明免费无广告、无账号，支持电脑键盘或手柄、手机横屏触控；在线挑战榜与匿名访问统计存在，离线和存档未核实。代码 MIT，官方美术、音乐和名称保留版权，源码版使用程序生成素材；未实际试玩。",
      "meta": [
        "5–10 分钟 · 键盘 / 手柄 / 触屏",
        "免费免账号 · 在线榜",
        "代码 MIT · 官方素材保留版权"
      ],
      "source": "https://github.com/tebeus/teb-run",
      "playUrl": "https://play.tebrun.io/",
      "playLabel": "官方页面在线玩 ↗"
    }
  ],
  "deepDive": {
    "title": "VHDL 常量计算：为什么静态展开的数学函数值得检查",
    "text": "GHDL 此次修复针对 ieee.math_real 的双参数 arctan(y,x) 和 log(x,base) 在静态展开阶段错误丢失第二个参数。它影响编译期计算常量的设计，而运行时函数原本正确；作者指出 GCC 后端未复现，并加入回归用例。对于依赖计算常量生成参数的工程，可先在目标 GHDL 版本用 arctan(1,0) 和 log(8,2) 写最小断言，检查结果约为 π/2 与 3，再结合现有仿真测试确认。该修复没有板级时序、资源或实机测试，不能推断 FPGA 设计已被验证。本机未运行仿真。",
    "source": "https://github.com/ghdl/ghdl/pull/3476"
  },
  "noise": "判断而非事实：单个 INT4 核心的加速数字可能让人以为低位量化总比 INT8 快；显卡能力、算子形状、模型质量和完整工作流都可能改变结论。"
},
  {
    date: "2026-11-06",
    label: "NOV 06",
    pulse: "今天值得关注的是让视觉模型和硬件更容易落地：RelayVSR 接入视频超分节点，INT4 生图推理获得新后端，Gowin 两块开发板的开源支持也有可复现进展。研究截止北京时间 11 月 6 日 12:20：10 条技术信号、6 项趣味发现；本地可部署统计 9 项有本地工具路径的技术项目，机器人仿真实验未计入。",
    metrics: [
      { value: "16", label: "今日条目" },
      { value: "9", label: "本地可部署" },
      { value: "1", label: "具身进展" },
      { value: "2", label: "FPGA / EDA" }
    ],
    items: [
      {
        category: "视频超分 / 关键帧扩散",
        level: "NOV 06 MAIN · 北京时间",
        title: "RelayVSR 视频超分进入 ComfyUI 主干",
        summary: "05:14 合入：新增视频条件和解码节点，利用稀疏关键帧与轻量逐帧解码器做 2× / 4× 放大；工作流不需要文本编码器。",
        why: "适合愿意搭节点的视频修复实验者。新移植需要支持 window_attention 的 comfy-kitchen，长片使用分块和 INT8 KV 缓存；权重可用性与独立许可本次未核实，模型原项目代码为 Apache-2.0。PR 未给此次 ComfyUI 工作流的显存与速度数据，论文的 A100 结果不能直接套用；本机未复现。这是不同于 11 月 4 日 SeedVR2 切片和 5 日 H3 潜空间二次放大的模型。",
        meta: ["2× / 4× · 每 15 帧关键帧", "主干节点 · 不需要文本编码器", "权重许可 / 显存要求待核"],
        source: "https://github.com/Comfy-Org/ComfyUI/pull/17511",
        playUrl: "https://github.com/kopperx/RelayVSR",
        playLabel: "原项目与方法说明 ↗"
      },
      {
        category: "图像生成 / INT4 推理加速",
        level: "NOV 06 MAIN · 北京时间",
        title: "stable-diffusion.cpp 加入打包 INT4 模型和 CUDA 优化",
        summary: "00:35 开始支持 ComfyUI 的 W4A4 / W4A8 打包权重；01:59 又为符合条件的 CUDA 算子加入 CUTLASS 路径。",
        why: "适合自行构建本地生图后端的人。作者在 Windows、RTX 4090 24 GB、CUDA 13.4 和 CPU 卸载的固定配置下，Krea2 512² 采样从 2.438 提升到 10.167 it/s；这是相同 INT4 权重的优化前后，非完整出图时间，也非与同画质 FP16 对比。相同设置的 INT8 参考值为 11.269 it/s。CPU、HIP、MUSA、Vulkan 有对应路径但具体设备兼容性需实测；代码 MIT、各模型权重许可另核。与昨日 H3 视频二次超分和 MOSS Vulkan 融合是不同进展。",
        meta: ["Windows / RTX 4090 单例", "Krea2 采样 2.438 → 10.167 it/s", "INT4 主干 · 模型许可另核"],
        source: "https://github.com/leejet/stable-diffusion.cpp/pull/2278",
        playUrl: "https://github.com/leejet/stable-diffusion.cpp/pull/2276",
        playLabel: "INT4 格式与后端支持 ↗"
      },
      {
        category: "图像生成 / 文本编码器量化",
        level: "NOV 06 MAIN · 北京时间",
        title: "InvokeAI 可识别 MOSS-Image 的 INT8 文本编码器",
        summary: "11:14 合入：修正 Comfy-Org 的 Qwen3.5 9B INT8 文件被识别为 Text LLM 的问题，并让加载器保留其量化线性层。",
        why: "适合本地 MOSS-Image 工作流用户。量化编码器文件约 9.75 GB 是下载大小，不是整体显存要求；作者仅在 RTX 4090、1024²、30 步和 3 条提示词上比较，INT8 与 BF16 的细节有变化。URL / Starter 安装、ROCm、MPS 和 24 GB 以下显卡尚未实测；本地文件仍可能被识别成 Text LLM。主干代码与该量化文件标 Apache-2.0，其余模型组件许可另核。本次与昨日 MOSS Vulkan 算子融合关注的是不同部件。",
        meta: ["Qwen3.5 9B INT8 · 文件约 9.75 GB", "RTX 4090 少量样本 · 非无损", "未验证 24 GB 以下显卡"],
        source: "https://github.com/invoke-ai/InvokeAI/pull/10177",
        playUrl: "https://huggingface.co/Comfy-Org/MOSS-Image/blob/main/text_encoders/qwen3.5_9b_int8_convrot.safetensors",
        playLabel: "量化编码器与许可 ↗"
      },
      {
        category: "FPGA / Gowin BSRAM 与 PLL",
        level: "NOV 06 MAIN · 北京时间",
        title: "Apicula 补齐 Tang Console 60K 的部分 BSRAM 与 PLL",
        summary: "08:00 合入：针对 GW5AT-60B 修复 BSRAM 复位及部分连线，加入三个 PLL 位置并移植 11 个 BSRAM 示例。",
        why: "适合使用 Yosys / nextpnr / Apicula 研究 Gowin 器件的人。作者用 Gowin 1.9.10.03 数据生成芯片库，在实体 Tang Console 60K 上报告 133 MHz、64 MB SDRAM 测试无错，以及手工例化 SDPB 读回正常；Yosys 推断的 4 位 DPB 仍读错，RGB 图样缺面板未测。示例默认允许时序失败，需检查自己的时序报告；无资源占用数据，MIT 代码，本机未烧板。不同于昨日 9K / 20K DVI 示例。",
        meta: ["GW5AT-60B · Tang Console 60K", "实板 133 MHz SDRAM 测试", "推断 4 位 DPB 仍有读错"],
        source: "https://github.com/YosysHQ/apicula/pull/573",
        playUrl: "https://github.com/YosysHQ/apicula/blob/master/examples/gw5a/Makefile",
        playLabel: "示例构建目标与时序选项 ↗"
      },
      {
        category: "FPGA / JTAG 原语与时钟",
        level: "NOV 06 MAIN · 北京时间",
        title: "Tang Nano 4K 的 GW_JTAG 获得开源工具链支持",
        summary: "05:25 合入 GW1NSR-4C 的 GW_JTAG 芯片库和打包支持，给用户逻辑提供 ER1 / ER2 JTAG 接口。",
        why: "适合想在 Nano 4K 上实验片内调试的人。作者在实板对 5 个布局种子各做 299 次 32 位 ER1 往返测试；直接用 TCK 作时钟时其中一个布局有 275 次错误，即使 nextpnr 未报时序违规，改用板载 27 MHz 过采样后测试通过。复现依赖手工修改 Apicula 0.35 芯片库与指定 nextpnr 版本，PR 未附完整测试设计；代码 MIT，本机未上板。",
        meta: ["Tang Nano 4K · GW1NSR-4C", "ER1 / ER2 · 5 个布局种子", "TCK 时钟风险 · 芯片库需手工调整"],
        source: "https://github.com/YosysHQ/apicula/pull/578"
      },
      {
        category: "具身智能 / 机械臂仿真评测",
        level: "NOV 05 MAIN · 非今日发布",
        title: "LeRobot 接入 RoboLab 桌面操作仿真",
        summary: "11 月 5 日 22:41 合入：可在 Isaac Lab 中评测 RoboLab 的 120 项桌面任务，使用模拟 Franka 机械臂和 Robotiq 2F-85 夹爪。",
        why: "适合研究 VLA 评测与仿真复现的人。作者在 RTX 4060 Ti 16 GB 上用未经 RoboLab 训练的 SmolVLA 运行 750 步冒烟测试，两个并行 episode 用时 144 秒，但未验证任务成功，也没有新的实机结果；另一次使用两路 720p 模拟相机。需 Isaac Sim 6.0.1、Isaac Lab 3.0 beta 2 及指定资产，依赖冲突可能需分离策略服务；代码和所用旧权重 Apache-2.0，资产多数受 CC BY-NC-SA 4.0 等条款约束。与昨日 YAM 双臂实机驱动是不同平台和进展。",
        meta: ["仅仿真 · Franka + Robotiq", "RTX 4060 Ti 16 GB 冒烟测试", "无任务成功验证 · 资产许可另核"],
        source: "https://github.com/huggingface/lerobot/pull/5194",
        playUrl: "https://huggingface.co/lerobot/smolvla_robomme",
        playLabel: "测试所用旧权重 ↗"
      },
      {
        category: "本地 LLM 推理 / Hexagon 后端",
        level: "NOV 06 MAIN · 北京时间",
        title: "llama.cpp 修复 Hexagon 后端的张量管理",
        summary: "10:15 合入：调整权重分块、同步和张量去重，并重新默认启用 Host Buffer；面向高通 Hexagon 本地推理后端。",
        why: "适合自行编译移动端或高通 NPU 后端的人。作者说明默认 Host Buffer 有助于减少中间复制，但可能增加 NPU 虚拟地址空间压力；IQ8、IQ9 和较老 Android 手机可用 --no-host 恢复原行为。PR 没给具体端到端速度、内存或机型覆盖，代码 MIT、模型许可另核，尚需自行构建与验证；这是不同于昨日 OpenCL 注意力尺寸优化的后端改动。",
        meta: ["Hexagon / 高通 NPU", "旧 Android / IQ8 / IQ9 可用 --no-host", "无具体速度和内存数据"],
        source: "https://github.com/ggml-org/llama.cpp/pull/31744"
      },
      {
        category: "编码 Agent / 提交失败恢复",
        level: "NOV 06 MAIN · 北京时间",
        title: "Codex 改进云端消息确认与草稿恢复",
        summary: "11:51 合入：终端界面根据云端回执确认提交；拒绝或无法确认送达的内容保留，避免丢失草稿或自动重复发送。",
        why: "适合使用 Codex 终端界面和云端会话的人。改动还按客户端消息 ID 协调恢复后的排队输入、会话中断和恢复；作者增加回执、排队顺序、丢失回复和恢复测试。这是主干可靠性修复，不表示当前安装版本已包含，也不能代替权限隔离或人工核对；未在本机复现。与昨日工作区权限解析更新不同。",
        meta: ["终端界面 / 云端会话", "保留被拒绝或不确定的草稿", "作者回归测试 · 主干更新"],
        source: "https://github.com/openai/codex/pull/59817"
      },
      {
        category: "本地语音工具 / 日志隐私",
        level: "NOV 06 MAIN · 北京时间",
        title: "Hex 停止在事件日志保留听写原文并收紧权限",
        summary: "05:55 和 06:09 合入两项修复：事件日志不再写入口述文本，Unix 日志目录与文件尽力收紧为仅所有者可读写。",
        why: "适合在 macOS、Windows 或 Linux 使用本地语音输入的人。重要边界：旧日志里的原文不会自动删除，process.log 和导出的会议文件也有各自范围；权限收紧失败时应用会警告并继续，Windows 的权限行为不同。作者增加回归测试但未在其 Mac 上完成本机构建；新主干不代表已安装版本自动受保护。这里是 11 月 4 日 GPU 空闲优化之后的隐私新进展。",
        meta: ["macOS / Windows / Linux", "旧日志不会自动清除", "权限收紧为尽力执行"],
        source: "https://github.com/anomalyco/hex/pull/1423",
        playUrl: "https://github.com/anomalyco/hex/pull/1424",
        playLabel: "日志权限修复 ↗"
      },
      {
        category: "数据库内核 / WAL 检查点",
        level: "NOV 05 MAIN · 非今日发布",
        title: "DuckDB 修复空 WAL 强制检查点期间的恢复问题",
        summary: "11 月 5 日 22:00 合入：即使 WAL 起初为空，强制检查点也先轮转日志，避免期间提交的事务与数据库头使用不一致的代次。",
        why: "适合关注嵌入式数据库持久化的开发者。此前特定并发顺序下重启可能无法打开数据库；作者新增在检查点期间提交、重启后核对全部 1010 行的回归测试。该修复仍是主干代码，不代表所有发行版已经包含；生产环境应核对版本并按项目文档备份，不要将它解读为所有 WAL 故障均已解决。",
        meta: ["强制检查点 / 并发提交", "新增重启恢复回归测试", "主干修复 · 非今日发布"],
        source: "https://github.com/duckdb/duckdb/pull/28274"
      },
      {
        category: "物理沙盒 / 挖矿与电路建造",
        level: "趣味发现 · 非今日发布",
        title: "Cinderlift：挖矿、炼金属，再接线逃离星球",
        summary: "建议 20–30 分钟：挖矿、熔炼并搭建传感器与线路；温度和材料会影响熔化、导热及机器运作。",
        why: "官网提供免费的电脑浏览器和 Windows 测试版，键盘鼠标操作，并支持最多四人联机；浏览器版存档保存在本机，清除网站数据可能丢失。联机需联网，单机账号及离线条件尚未核实；Windows 下载尚未代码签名。源码公开但未找到明确许可，不能据此认定为标准开源。本次未安装或试玩。",
        meta: ["20–30 分钟 · 桌面键鼠", "免费测试版 · 最多四人", "源码公开 / 许可未核实"],
        source: "https://github.com/kylerharris730-source/crucible",
        sourceLabel: "公开源码 / 许可待核 ↗",
        playUrl: "https://cinderlift.com/",
        playLabel: "官方页面在线玩 ↗"
      },
      {
        category: "浏览器游戏 / 虚拟宠物养成",
        level: "趣味发现 · 非今日发布",
        title: "Tamagochi：照顾你的小宠物 Mori",
        summary: "建议每天 5–10 分钟：喂食、洗澡、拥抱和探索，也能玩接星星与记忆小游戏。",
        why: "作者说明电脑和手机浏览器适配，免费、无广告、无需账号，源码 MIT；首次联网安装成 PWA 后可离线是作者说明，本次未验证。进度保存在本机并可导出，清除网站数据可能丢失；官方入口服务器有响应，但本次未实际试玩。",
        meta: ["5–10 分钟 · 电脑 / 手机", "免费免账号 · MIT", "本机存档可导出 · 离线未实测"],
        source: "https://github.com/Tech-aficionado/Tamagochi---Open-Source-Game",
        sourceLabel: "作者源码 / MIT ↗",
        playUrl: "https://tamagochi-open-source-game.vercel.app/",
        playLabel: "作者页面在线玩 ↗"
      },
      {
        category: "浏览器游戏 / 弹幕擦弹",
        level: "趣味发现 · 非今日发布",
        title: "ArcadePipe：擦着弹幕飞，攒满全屏大招",
        summary: "建议 3–10 分钟：飞机自动射击，控制方向从子弹旁擦过累积分数，蓄满 NOVA 后清场。",
        why: "作者页说明电脑鼠标或手机触摸即可玩，免费、无需账号、无广告；排行榜需联网，个人最高分存于本机，清理浏览器数据可能丢失。代码 MIT，配乐不在 MIT 授权范围内；源码可本地运行但无在线排行榜，官方网页离线能力未验证。本次未试玩。",
        meta: ["3–10 分钟 · 鼠标 / 触摸", "免费免账号 · 在线排行榜", "代码 MIT · 配乐另有版权"],
        source: "https://github.com/pazpop/arcadepipe",
        sourceLabel: "作者源码 / MIT ↗",
        playUrl: "https://pazpop.itch.io/arcadepipe",
        playLabel: "作者页面在线玩 ↗"
      },
      {
        category: "互动可视化 / 物理实验",
        level: "趣味发现 · 非今日发布",
        title: "Physics Playground：在浏览器里玩六种物理实验",
        summary: "建议 5–15 分钟：推倒多米诺、发射卫星、摆弄摆锤，或在水面上叠加波纹。",
        why: "官方页面称无需下载或账号，可用电脑鼠标、键盘或触摸屏免费体验；可在当前浏览器保存一个场景，清理网站数据可能丢失。源码和许可证未找到，离线能力未知；页面文字和交互入口可读取，本次未实际试玩。",
        meta: ["5–15 分钟 · 鼠标 / 键盘 / 触摸", "免费 · 无需账号", "源码与离线能力未核实"],
        source: "https://random.express/physics-playground/",
        sourceLabel: "官方实验说明 ↗",
        playUrl: "https://random.express/physics-playground/",
        playLabel: "打开物理沙盒 ↗"
      },
      {
        category: "创意编程 / 程序生成锦鲤池",
        level: "趣味发现 · 非今日发布",
        title: "Nagomi：点一下水面，看锦鲤游过来",
        summary: "建议 5–10 分钟：点击或触摸聚拢锦鲤，电脑按空格可驱散；水波、荷叶与天气一起变化。",
        why: "作者提供浏览器入口和可选水声；源码公开但采用 PolyForm Noncommercial 1.0.0，限制商业用途，并非标准开源许可。入口的服务器响应正常，但未验证实际运行；收费、账号、离线及手机表现尚未核实，本次未试玩。",
        meta: ["5–10 分钟 · 鼠标 / 触摸", "源码公开 · 限非商业用途", "实际运行与费用未核实"],
        source: "https://github.com/msk1039/nagomi",
        sourceLabel: "源码与非商业许可 ↗",
        playUrl: "https://nagomi-blue.vercel.app/",
        playLabel: "作者互动页面 ↗"
      },
      {
        category: "浏览器游戏 / 维基跳转竞速",
        level: "趣味发现 · 非今日发布",
        title: "WikiSpeedrun：只靠词条链接抵达终点",
        summary: "建议 5–15 分钟：从起点维基词条沿正文链接寻找终点，比比自己的用时和点击次数。",
        why: "作者仓库说明无需注册、支持多语言和当局进度，源码 MIT；在线读取词条需要联网。官方入口服务器有响应，但网页脚本未执行验证；收费、手机适配与进度是否跨会话保留尚未核实，本次未试玩。",
        meta: ["5–15 分钟 · 浏览器链接跳转", "无需注册 · 词条需联网", "MIT · 手机适配未核实"],
        source: "https://github.com/B0und/WikiSpeedrun",
        sourceLabel: "作者源码 / MIT ↗",
        playUrl: "https://wikispeedrun.org/",
        playLabel: "官方入口 ↗"
      }
    ],
    deepDive: {
      title: "RelayVSR：用稀疏关键帧减少视频超分的扩散计算",
      text: "RelayVSR 的思路是把重计算集中到稀疏关键帧：每 15 帧用一步 Wan2.2 5B 处理关键帧，再让轻量 Flash 解码器结合关键帧潜变量与低清视频逐帧恢复细节。ComfyUI 新增条件和解码节点，提供 2× / 4× 工作流，不需要文本编码器；对长片使用分块因果注意力和 INT8 键值缓存。相比每帧都运行较重模型，这种设计旨在减少重复计算，但关键帧间的动态、细节一致性和真实画质需要用自己的素材比较。此次合入依赖支持 window_attention 的 comfy-kitchen；权重可访问性、独立许可、ComfyUI 版本的显存和耗时尚未核实，论文的 A100 数字也不是普通显卡的保证。建议先核对工作流及权重许可，用短片对比原视频和输出、检查细节闪烁，再决定是否尝试长片；本机未运行。",
      source: "https://github.com/Comfy-Org/ComfyUI/pull/17511"
    },
    noise: "判断而非事实：一次 RTX 4090 上的 INT4 采样加速很容易被说成所有电脑都能更快出图。这里比较的是同一 INT4 路径的优化前后，INT8 在其中一个测试反而更快；模型质量、加载、编码器和不同后端都需要分别测量。"
  },
  {
    date: "2026-11-05",
    label: "NOV 05",
    pulse: "今天的重点是把视觉模型与硬件真正接起来：语音驱动视频获得 ComfyUI 工作流，视频潜空间超分支持二次细化，Gowin 开源工具链和双臂机器人也有可复现方向。研究截止北京时间 11 月 5 日 10:22：10 条技术信号、6 项趣味发现；本地可部署数统计 8 项具备本地工具路径的技术项目，两个机器人实验不计入。",
    metrics: [
      { value: "16", label: "今日条目" },
      { value: "8", label: "本地可部署" },
      { value: "2", label: "具身进展" },
      { value: "1", label: "FPGA / EDA" }
    ],
    items: [
      {
        category: "视频生成 / 语音驱动动画",
        level: "NOV 05 COMMIT · 北京时间",
        title: "Kandinsky S2V 增加 ComfyUI 工作流",
        summary: "06:51 提交官方扩展：输入参考图与已有语音，生成说话者的全身视频；支持 Lite 和 Pro 蒸馏版，语音是输入条件。",
        why: "适合愿意手动配置节点的本地视频实验者。官方在 H100 上限制 ComfyUI 使用 24 GB 显存并卸载模型，生成两段共 10 秒视频含加载耗时 Lite 115 秒、Pro 470 秒；不是 4090 实测或全机最低内存。需 CUDA、ComfyUI 0.38+，Lite / Pro 分别约 27 / 66 GB 下载；非蒸馏版和高清模式暂不支持。代码与 Lite 蒸馏权重 MIT，其他组件许可另核；尚需手动安装，本机未复现。",
        meta: ["参考图 + 已有语音 · CUDA", "H100 / 24 GB 配额单例", "Lite 约 27 GB 下载 · 组件许可另核"],
        source: "https://github.com/kandinskylab/kandinsky-s2v/commit/cc140d5a597c14957868df3d59924d8d9e4ed74e",
        playUrl: "https://github.com/kandinskylab/kandinsky-s2v/blob/main/dev/comfyui/README.md",
        playLabel: "官方配置与模型下载 ↗"
      },
      {
        category: "视频生成 / 潜空间超分",
        level: "NOV 05 MAIN · 北京时间",
        title: "stable-diffusion.cpp 为 MiniMax-H3 增加视频二次超分",
        summary: "02:59 合入：先生成低分辨率视频，再用插值或学习型 3D 潜空间超分放大并二次细化；时间轴保持不变。",
        why: "适合想研究视频生成和超分工作流的用户。作者在 Windows CPU / MinGW、Q4_K_M 底模和 659 MB BF16 超分权重下，以 22 帧、512² 输出测试学习型超分 13.7 秒、细化 48.2 秒；一个输出保留音轨，但音频组合覆盖仍不完整。长片尚无时间分块、ROCm 未充分验证，首尾关键帧参数暂不支持。代码 MIT、第三方超分权重 Apache-2.0，H3 底模使用独立社区许可；未本机运行。",
        meta: ["Windows CPU 单例 · 22 帧 / 512²", "学习型超分 + 二次细化", "长片无时间分块 · 底模许可另核"],
        source: "https://github.com/leejet/stable-diffusion.cpp/pull/2249",
        playUrl: "https://huggingface.co/LBH-123-AI/Minimax_h3_latent_Upscaler",
        playLabel: "第三方超分权重 ↗"
      },
      {
        category: "图像生成 / 多图编辑",
        level: "NOV 04 MAIN · 非今日发布",
        title: "P-H3-Image 可通过 stable-diffusion.cpp 本地生成与编辑",
        summary: "11 月 4 日 23:24 合入：新增文生图、参考图编辑、8 步采样预设和本地服务示例；Pruna 的 ComfyUI 权重也已公开。",
        why: "适合愿意下载多个组件并自行构建的人。作者示例使用 INT8 模型、Qwen3-VL-4B、单帧 VAE 和 CPU 卸载，未给出该路径的显存或耗时。模型卡的约 21 GB 峰值和约 20 GB 下载对应特定 ComfyUI 4-bit 配置，不能套用到 sd.cpp；扩写器另计。权重遵循 MiniMax H3 Community License，模型卡列有地区及其他使用限制，代码 MIT；安装与许可需逐项核对。",
        meta: ["8 步 · 文生图 / 参考图", "21 GB 为不同 ComfyUI 配置", "权重有地区和使用条款"],
        source: "https://github.com/leejet/stable-diffusion.cpp/pull/2272",
        playUrl: "https://huggingface.co/PrunaAI/P-H3-Image-Comfy",
        playLabel: "官方权重与许可 ↗"
      },
      {
        category: "图像生成 / Vulkan 推理融合",
        level: "NOV 05 MAIN · 北京时间",
        title: "MOSS-Image 的运算融合扩展到 Vulkan 后端",
        summary: "03:01 合入：stable-diffusion.cpp 融合部分归一化、调制和 RoPE 输出，减少 Vulkan 执行中的中间写入；这是昨日 CUDA 优化后的不同后端进展。",
        why: "适合研究不同 GPU 后端的本地生图用户。作者在 RTX 4090 24 GB、MOSS-Image-SFT Q8_0、1024² 的三次交错测试中，采样由 1.403 升至 1.473 it/s；这不是完整出图时间，AMD 等其他品牌 GPU 未验证。代码 MIT，官方原始模型 Apache-2.0，量化文件及其余组件许可另查；主干代码未在本机复现。",
        meta: ["Vulkan · RTX 4090 单一配置", "采样 1.403 → 1.473 it/s", "其他 GPU 尚无验证"],
        source: "https://github.com/leejet/stable-diffusion.cpp/pull/2273"
      },
      {
        category: "FPGA / Gowin DVI 视频输出",
        level: "NOV 05 MAIN · 北京时间",
        title: "Apicula 用 Verilog 重写双板 DVI 图样示例",
        summary: "06:48 合入：用 Verilog 生成 640×480 彩色图样并输出 DVI；作者报告在 Tang Nano 9K 与 Tang Primer 20K 两块实板测试，也可用于 Gowin IDE。",
        why: "适合想练习 FPGA 视频时序与 TMDS 输出的人。开源路径使用 Yosys、nextpnr-himbaechel 和 gowin_pack；examples 下可选择相应板卡的 dvi-example 目标。Makefile 默认允许时序失败，生成 bitstream 不等于时序通过；作者未给资源或时序数值，本机未烧板。Apicula MIT；与昨日 Lattice 属性兼容修复是不同器件和任务。",
        meta: ["Tang Nano 9K / Primer 20K", "640×480 · Verilog / TMDS", "允许时序失败 · 须检查报告"],
        source: "https://github.com/YosysHQ/apicula/pull/579",
        playUrl: "https://github.com/YosysHQ/apicula/blob/master/examples/Makefile",
        playLabel: "构建目标与时序选项 ↗"
      },
      {
        category: "具身智能 / 双臂机器人驱动",
        level: "NOV 05 MAIN · 北京时间",
        title: "LeRobot 接入 YAM v1 单臂与双臂硬件",
        summary: "02:39 合入：新增 YAM v1 的单臂 / 双臂驱动、关节限位、反馈超时和重力补偿，并接入遥操作、录制及策略执行。",
        why: "适合研究可复现机器人控制的人。作者报告 Linux SocketCAN、双臂和三路 640×480 / 30fps 相机的 MolmoAct2 实机运行，10 秒片段中推理 29.82 Hz、插值动作 59.64 Hz；这不是抓取成功率。需要每臂 USB-CAN、YAM v1 和对应夹爪，首次下载 URDF；GPU 配置和成本未给出，载荷需重新校核。LeRobot 代码 Apache-2.0；所列约 21.8 GB 权重可查看，但模型许可与训练数据未明确，本机未测试。",
        meta: ["YAM v1 双臂 · 三路 RGB", "实机速率观察 · 无成功率", "Linux / USB-CAN · 权重许可未明"],
        source: "https://github.com/huggingface/lerobot/pull/4855",
        playUrl: "https://huggingface.co/lerobot/MolmoAct2-BimanualYAM-LeRobot",
        playLabel: "公开权重及模型卡 ↗"
      },
      {
        category: "具身智能 / VLA TensorRT 掩码",
        level: "NOV 05 MAIN · 北京时间",
        title: "GR00T N1.7 完善填充掩码和 TensorRT 导出",
        summary: "07:11 合入：补全视觉语言填充掩码，并让启用严格动作填充掩码的模型能够导出匹配的 TensorRT 引擎。",
        why: "适合在 NVIDIA GPU 上训练或部署 VLA 的研究者。改变动作掩码配置后需重新导出引擎；启用严格视觉语言掩码时，部分注意力仍运行在 PyTorch，某些含填充的 TensorRT 批次会被拒绝。已有检查点为兼容默认保持关闭，因此不代表旧模型自动改进；本次没有新增实机成功率或显存下限。代码 Apache-2.0，N1.7 权重采用 NVIDIA Open Model License，硬件与数据需另核。",
        meta: ["N1.7 · RGB / 状态 / 文本", "严格掩码须匹配导出引擎", "无新增实机结果 / 显存门槛"],
        source: "https://github.com/NVIDIA/Isaac-GR00T/pull/801",
        playUrl: "https://huggingface.co/nvidia/GR00T-N1.7-3B",
        playLabel: "模型卡与许可 ↗"
      },
      {
        category: "本地 LLM 推理 / OpenCL 注意力",
        level: "NOV 05 MAIN · 北京时间",
        title: "llama.cpp 的 OpenCL 路径覆盖更多注意力头尺寸",
        summary: "02:45 合入：调整 Flash Attention 路径以处理更多分组查询与注意力头尺寸；这是昨日 Q2_0 矩阵向量优化之外的注意力更新。",
        why: "适合自行构建并测试 OpenCL 推理的人。作者在 Gemma 4 12B Q4_K_M、4K 历史上下文的单例中，256 token 解码由 1.77 升至 13.33 token/s；PR 未说明测试设备型号，其他模型和驱动表现差异很大。6.62 GiB 是模型文件大小而非运行内存或推荐配置。代码 MIT，模型许可另查；主干未在本机复现。",
        meta: ["OpenCL / Flash Attention", "单例：4K 上下文解码 1.77 → 13.33 token/s", "设备型号未说明 · 不能外推"],
        source: "https://github.com/ggml-org/llama.cpp/pull/31633"
      },
      {
        category: "LLM 推理服务 / WSL 显存识别",
        level: "NOV 05 MAIN · 北京时间",
        title: "vLLM 修复 WSL 下 NVIDIA 集成 GPU 的内存估算",
        summary: "04:01 合入：Windows 的 WSL 环境使用 CUDA 报告的可用内存，而非将 WSL 虚拟机的可用 RAM 当作 GPU 分配预算。",
        why: "适合在 WSL 笔记本或工作站上自托管模型的开发者。作者提供的测试机为 128 GB 系统内存、64 GB GPU 保留区域的 ASUS ProArt P16 RTX Spark；其 27B NVFP4 模型在特定配置下由启动失败变为成功，这不是普通 PC 的最低要求或速度测试。回归测试包含模拟硬件信息，未重新运行同机 WSL 模型；代码 Apache-2.0，具体模型许可另核。",
        meta: ["WSL / NVIDIA 集成 GPU", "作者高内存工作站单例", "启动正确性 · 非性能提升"],
        source: "https://github.com/vllm-project/vllm/pull/64782"
      },
      {
        category: "编码 Agent / 工作区权限",
        level: "NOV 05 MAIN · 北京时间",
        title: "Codex 在启动隔离环境时统一解析工作区权限",
        summary: "08:30 合入：合并额外权限后再解析工作区根目录规则，保留显式拒绝规则；空根目录列表不授予工作区访问。",
        why: "适合关注本地编码 Agent 权限边界的人。更新还让 Windows 受限令牌准备使用共享转换路径；作者增加空根目录、子路径、拒绝规则和 Windows 包装参数测试。它是主干实现与测试变化，不能由此推断所有旧版本都存在同一漏洞，也不能替代对具体授权的检查；本机未验证该构建。",
        meta: ["工作区根目录 / 显式拒绝", "Windows 受限令牌", "主干测试 · 非通用安全结论"],
        source: "https://github.com/openai/codex/pull/59530"
      },
      {
        category: "安卓游戏 / 逻辑谜题合集",
        level: "趣味发现 · 非今日发布",
        title: "Quiet Grid：手机里的一盒离线逻辑题",
        summary: "建议 5–15 分钟：在数织、Takuzu、扫雷、动物数独等小游戏中随手挑一关，适合碎片时间。",
        why: "作者与 F-Droid 说明适用于 Android 8.0+，免费、无广告和账号，可离线并在设备上保存进度；源码 GPL-3.0-only。F-Droid 列有通知、开机启动和振动等权限，通知用于可选提醒；清除应用数据可能丢失记录。本次没有安装或测试离线。",
        meta: ["5–15 分钟 · Android 触控", "GPL-3.0-only · 免费", "离线为作者说明 · 未安装"],
        source: "https://github.com/lendl/quiet-grid",
        sourceLabel: "作者源码 / GPL-3.0-only ↗",
        playUrl: "https://f-droid.org/en/packages/com.quietgrid.app/",
        playLabel: "F-Droid 官方发行页 ↗"
      },
      {
        category: "浏览器解谜 / 三维孔明锁",
        level: "趣味发现 · 非今日发布",
        title: "Interlocking Puzzle：拆开一把三维鲁班锁",
        summary: "建议 10–20 分钟：双击选中零件，再用键盘前后左右移动，寻找能拆开互锁结构的顺序。",
        why: "作者提供算法生成的三维拼锁和 MIT 源码，适合电脑鼠标加键盘；需要支持三维图形的浏览器。官方入口返回成功，但页面渲染、手机操作、费用、账号、存档和离线均未实测，也没有试玩。",
        meta: ["10–20 分钟 · 拆解空间结构", "MIT · 电脑鼠标 / 键盘", "页面渲染和离线未验证"],
        source: "https://github.com/anig1scur/interlocking-puzzle",
        sourceLabel: "作者源码 / MIT ↗",
        playUrl: "https://aeriszhu.com/interlocking-puzzle/",
        playLabel: "打开官方网页 ↗"
      },
      {
        category: "浏览器游戏 / 花园行走解谜",
        level: "趣味发现 · 非今日发布",
        title: "Squirm：带小虫走过旗帜、钻回洞里",
        summary: "建议 5–15 分钟：在小花园里控制虫子走到每面旗帜，并调整身体长度回到洞口。",
        why: "作者说明可用方向键 / WASD 或手机滑动，支持首次访问后的 PWA 离线；源码 MIT，需要 WebGL 浏览器。进度在本地，页面提供备份代码；站点有匿名统计选项，默认状态未核实。费用、账号、触控和离线本次未实测，未实际试玩。",
        meta: ["5–15 分钟 · 方向键 / 滑动", "MIT · 存档可备份", "离线与统计默认状态未实测"],
        source: "https://github.com/farzinmirzaie/squirm",
        sourceLabel: "作者源码 / MIT ↗",
        playUrl: "https://farzinmirzaie.github.io/squirm/",
        playLabel: "打开官方游戏 ↗"
      },
      {
        category: "浏览器沙盒 / 电路和机械",
        level: "趣味发现 · 非今日发布",
        title: "Joulefield：把灯、电机和齿轮连成一个沙盒",
        summary: "建议 15–30 分钟：在网页摆放电源、灯、电机、齿轮或管道，连起来看它们如何互动。",
        why: "更适合电脑鼠标操作。源码公开可查看，但仓库未找到许可证，授权状态不明；作者说明模拟未经独立工程审核，只供学习实验。在线版账号、费用、手机和离线未核实，本地副本可能随清除浏览器数据丢失；入口返回成功，未实际试玩。",
        meta: ["15–30 分钟 · 电路 / 机械", "源码可查看 · 授权未明", "学习沙盒 · 未试玩"],
        source: "https://github.com/nurlennart/physics-lab",
        sourceLabel: "项目源码 / 许可证未明 ↗",
        playUrl: "https://joulefield.com/",
        playLabel: "打开官方网页 ↗"
      },
      {
        category: "本地游戏 / 太空贸易探索",
        level: "趣味发现 · 非今日发布",
        title: "Endless Sky：开飞船做贸易、接任务和探险",
        summary: "建议首次玩 20–30 分钟：驾驶飞船运货或载客，赚取升级资金，也可以探索新星系或与海盗交战。",
        why: "官网提供 Windows、macOS、Linux 免费下载，适合电脑键盘和鼠标；程序代码 GPLv3 或更高，图像等素材许可各异。官方手册说明落地并操作时会自动保存，飞行中退出可能失去上次离港后的进度；账号和离线未独立核实，本次未安装或试玩。",
        meta: ["20–30 分钟 · 太空贸易", "Windows / macOS / Linux", "代码 GPLv3+ · 素材许可各异"],
        source: "https://github.com/endless-sky/endless-sky",
        sourceLabel: "项目源码 / 许可说明 ↗",
        playUrl: "https://github.com/endless-sky/endless-sky/releases",
        playLabel: "官方发行下载 ↗"
      },
      {
        category: "本地游戏 / 软体车辆模拟",
        level: "趣味发现 · 非今日发布",
        title: "Rigs of Rods：驾驶会变形的车和飞机",
        summary: "建议首次玩 20–30 分钟：选择汽车、卡车或飞机，在软体物理环境里驾驶并观察车辆变形。",
        why: "官网提供 Windows 和 Linux 下载，既有单人也有可选多人模式；官方 Windows 配置列出 4 GB 内存和 5 GB 空间。程序 GPLv3 或更高，素材及依赖许可另核；操作设备、账号和离线情况未独立核实，本次未安装或试玩。",
        meta: ["20–30 分钟 · 车辆软体物理", "Windows / Linux · 官方列 4 GB RAM", "单人 / 可选多人 · 未安装"],
        source: "https://github.com/RigsOfRods/rigs-of-rods",
        sourceLabel: "项目源码 / GPLv3+ ↗",
        playUrl: "https://www.rigsofrods.org/download",
        playLabel: "官方下载中心 ↗"
      }
    ],
    deepDive: {
      title: "从 Verilog 到屏幕：Gowin FPGA 的 DVI 示例怎样复现",
      text: "Apicula 的新示例把 DVI 图样驱动改写成 Verilog：以像素时钟生成 640×480 彩色图样，再编码为三路 TMDS 数据并通过器件的串行输出原语送出。作者报告在 Tang Nano 9K（GW1NR-LV9QN88PC6/I5）和 Tang Primer 20K（GW2A-LV18PG256C8/I7）两块板上测试，也可在 Gowin IDE 使用；PR 没有提供资源占用、布局布线时序或测试方法。开源复现路径为 Yosys 综合、nextpnr-himbaechel 布局布线，再由 gowin_pack 生成 bitstream；在 examples 目录可选择 make dvi-example-tangnano9k.fs 或 make dvi-example-primer20k.fs。需要对应板卡、视频连接与匹配的工具链和引脚约束。特别注意 Makefile 默认含 --timing-allow-fail：有 bitstream 并不证明时序收敛，建议先检查时钟约束和时序报告，再到实板观察显示效果。本次未在本机综合或烧板。",
      source: "https://github.com/YosysHQ/apicula/pull/579"
    },
    noise: "判断而非事实：视频模型展示一段同步说话的画面，容易让人以为普通电脑都能实时生成；权重下载量、显存与系统内存、实际帧数和不同显卡的耗时都需要分别核对。"
  },
  {
    date: "2026-11-04",
    label: "NOV 04",
    pulse: "今天最值得关注的是本地工作流的内存与兼容性：SeedVR2 视频超分按显存调整切片，FLUX.3 提示词扩写器接入 InvokeAI，VHDL 工具与机器人策略也有实质更新。研究截止北京时间 11 月 4 日 16:28：10 条技术信号和 6 项趣味发现；本地可部署统计 8 项有本地运行路径的技术工具，两个具身实验保守起见未计入。",
    metrics: [
      { value: "16", label: "今日条目" },
      { value: "8", label: "本地可部署" },
      { value: "2", label: "具身进展" },
      { value: "1", label: "FPGA / EDA" }
    ],
    items: [
      {
        category: "视频超分 / VAE 显存调度",
        level: "NOV 04 MAIN · 北京时间",
        title: "ComfyUI 让 SeedVR2 按空闲显存调整视频切片",
        summary: "13:20 合入：视频 VAE 编解码会依据可用显存选择时间切片长度；条件允许时把部分缓存留在 GPU，否则回退到主机内存。",
        why: "适合本地修复或超分视频的人。作者在 RTX 5090、FP16、81 帧 1248×720 的单一测试中，SeedVR2 3B 分块超分流程由 38.3 秒降至 23.0 秒，非分块由 22.7 秒降至 17.3 秒；没有给出通用最低显存，其他卡或素材须自行测量。ComfyUI 代码 GPL-3.0，SeedVR2-3B 原始权重标注 Apache-2.0；本次未本机复现。改动晚于当日 09:12 的 v0.44.0 发布，不能视为该版已包含。",
        meta: ["RTX 5090 · 81 帧单例", "分块流程 38.3 → 23.0 秒", "主干更新 · 非 v0.44.0"],
        source: "https://github.com/Comfy-Org/ComfyUI/pull/17508",
        playUrl: "https://huggingface.co/ByteDance-Seed/SeedVR2-3B",
        playLabel: "官方权重 / 许可 ↗"
      },
      {
        category: "图像生成 / 提示词扩写",
        level: "NOV 04 MAIN · 北京时间",
        title: "InvokeAI 可加载 FLUX.3 的图文提示词扩写器",
        summary: "15:15 合入：此前未能正确识别的 9B 图文扩写器，现在可作为 Text LLM 用于 Expand Prompt 和对应节点；这是基础 FLUX.3 模型接入后的新增能力。",
        why: "适合想在本地整理生图或图生图提示词的用户。作者在 RTX 4090、扩写器已加载的单模型测试中，BF16 峰值 19.7 GiB、INT8 峰值 12.8 GiB；并非扩写器与生图模型同时运行的总显存。部分文件夹 BF16、单文件 BF16 / INT8 可用，GGUF、w4a8 等暂不支持；旧条目需重新识别，专用自动扩写节点仍待后续。扩写器 Apache-2.0，FLUX.3 主模型许可不同；主干未本机复现。",
        meta: ["RTX 4090 · 9B 图文扩写器", "INT8 单模型峰值 12.8 GiB", "模型和主工作流许可分开核对"],
        source: "https://github.com/invoke-ai/InvokeAI/pull/10092",
        playUrl: "https://huggingface.co/black-forest-labs/flux-3-image-klein-pup",
        playLabel: "扩写器模型卡 ↗"
      },
      {
        category: "图像生成 / CUDA 推理融合",
        level: "NOV 04 MAIN · 北京时间",
        title: "stable-diffusion.cpp 融合 MOSS-Image 的部分 CUDA 运算",
        summary: "02:01 合入：融合部分 RMSNorm、调制与 RoPE 输出步骤，减少中间转换；这是不同于此前 ComfyUI MOSS 分块处理的推理内核更新。",
        why: "适合愿意自行构建的本地生图用户。作者在 Windows、RTX 4090 24 GB、CUDA 13.4、Q8_0 与 CPU offload 的 1024² 单一配置中，采样吞吐由 1.54 到 1.59 it/s；不等于完整出图时间，也不能推广到其他硬件。项目代码 MIT，官方 MOSS-Image-SFT 权重 Apache-2.0，量化文件和其他组件许可另查；未本机复现。",
        meta: ["Windows / RTX 4090 · Q8_0", "采样 1.54 → 1.59 it/s", "主干 · 其他配置须实测"],
        source: "https://github.com/leejet/stable-diffusion.cpp/pull/2269",
        playUrl: "https://huggingface.co/OpenMOSS-Team/MOSS-Image-SFT",
        playLabel: "官方模型卡 ↗"
      },
      {
        category: "FPGA / Lattice 工具链兼容",
        level: "NOV 04 MAIN · 北京时间",
        title: "Yosys 输出 Verilog 属性时兼容 Lattice Diamond LSE",
        summary: "00:17 合入：为部分 32 位非字符串整数属性输出无位宽十进制，例如 syn_keep = 1，解决作者使用 Amaranth → Yosys → Diamond LSE 时的属性格式兼容问题。",
        why: "适合用开源前端配合 Lattice Diamond LSE 综合的开发者。仅处理值在 0 至 2³¹−1 的已定义属性；作者只报告在 LSE 上测试，没有给出具体芯片、资源、时序或其他工具结果。Diamond 是商业工具链，Yosys 代码 ISC；这是主干互通性修复，不代表 FPGA 更快或更省资源。与昨日 Nexus DSP 推断更新不同。",
        meta: ["Amaranth → Yosys → Diamond LSE", "32 位整数属性 · 格式兼容", "无器件资源 / 时序数据"],
        source: "https://github.com/YosysHQ/yosys/pull/6387"
      },
      {
        category: "具身智能 / VLA 机器人策略",
        level: "NOV 03 MAIN · 非今日发布",
        title: "LeRobot 接入 G0.5，作者报告双摄机械臂实机执行",
        summary: "11 月 3 日 20:00 合入：接入基于 Qwen3.5-2B 的 G0.5 策略，支持 flow matching 与 ActionCodec 两种动作头及相机、关节映射。",
        why: "适合研究机器人策略迁移的人。作者称在 OMX 六关节臂、顶置与腕部相机上微调后，两种动作头均完成任务，但没有试验次数或成功率；1×A100 80 GB、batch 8 所测 39.6 GB 是训练数据，不是推理最低门槛。四个转换检查点在 PR 中标为私有，所用数据访问与许可未能核实；原模型需接受 G0.5 非商业社区许可，代码和权重不能一概视为 Apache。未本机复现。",
        meta: ["OMX 六关节 · 顶置 / 腕部相机", "作者实机执行 · 成功率未给出", "转换权重私有 · 非商业许可"],
        source: "https://github.com/huggingface/lerobot/pull/4445",
        playUrl: "https://huggingface.co/OpenGalaxea/G05",
        playLabel: "原模型卡 / 使用条款 ↗"
      },
      {
        category: "具身智能 / 世界动作模型",
        level: "NOV 04 MAIN · 北京时间",
        title: "FastWAM 增加相对动作和 CPU 文本编码选项",
        summary: "00:46 合入：LeRobot 的 FastWAM 可选择相对动作、逐样本损失，并可将冻结的文本编码器放在 CPU、按 episode 缓存提示词；三项默认关闭。",
        why: "适合尝试世界动作模型训练和部署的研究者。作者报告 23 项策略测试通过；公开 fastwam_base 模型卡标注 Apache-2.0、6B BF16，示例使用两路 RGB、8 维状态与 7 维动作，但卡面尚无评测结果。这次没有新的实体或仿真成功率、指定机器人平台或最低显存，约 11 GB 是文本编码器体量而非系统总内存；数据和硬件成本需另行选择与核实。",
        meta: ["6B BF16 · 两路 RGB 示例", "23 项策略测试 · 非实机评测", "约 11 GB 为编码器体量"],
        source: "https://github.com/huggingface/lerobot/pull/4657",
        playUrl: "https://huggingface.co/lerobot/fastwam_base",
        playLabel: "公开模型卡 / Apache-2.0 ↗"
      },
      {
        category: "本地 LLM 推理 / Adreno 量化",
        level: "NOV 04 MAIN · 北京时间",
        title: "llama.cpp 优化 Adreno 的 Q2_0 解码矩阵运算",
        summary: "16:07 合入：OpenCL 的 Q2_0 矩阵向量内核让每个线程计算更多行，改进特定 Adreno 路径；这是 10 月 30 日初步支持 Q2_0 之后的性能更新。",
        why: "适合愿意自己构建、测试端侧 GPU 推理的用户。作者在 X2-90、Qwen 3.5 2B Q2_0 单组测试中，512 token 解码由 68.19 到 102.39 token/s；4096 token 提示处理约 1077 到 1073 token/s，没有同步变快。510.87 MiB 是该模型文件大小，不是运行内存；需兼容 OpenCL 驱动、模型和构建选项，低比特质量及其他设备速度须自行比较。代码 MIT，模型许可另查。",
        meta: ["X2-90 / OpenCL · Q2_0", "单例解码 68.19 → 102.39 token/s", "文件体积 ≠ 运行内存"],
        source: "https://github.com/ggml-org/llama.cpp/pull/31577"
      },
      {
        category: "本地语音 / 桌面听写",
        level: "NOV 04 MAIN · 北京时间",
        title: "Hex 让 Windows 托盘空闲时释放 GPU 设备",
        summary: "15:49 合入：本地语音听写工具在窗口隐藏时按需释放 GPU，按快捷键时提前准备显示；该项目也出现在 GitHub 今日趋势榜。",
        why: "适合在 Windows、macOS 或 Linux 使用本地听写的人；官方提供安装包，首次使用需下载语音模型，项目代码 MIT，模型许可另核。作者在 RTX 5070 Ti 的 Windows 托盘空闲测试中，报告显存约 219 → 0 MB，属于无窗口、无模型的特定场景，机器同时有其他负载，不能当成模型推理显存；本次改动在开发主干，未确认稳定版包含，也未本机安装。",
        meta: ["Windows / macOS / Linux", "作者空闲测试：219 → 0 MB 显存", "首次下载模型 · 主干修改"],
        source: "https://github.com/anomalyco/hex/pull/1229",
        playUrl: "https://github.com/anomalyco/hex",
        playLabel: "官方下载与源码 ↗"
      },
      {
        category: "编码 Agent / 后台任务恢复",
        level: "NOV 04 MAIN · 北京时间",
        title: "OpenCode run 等待后台任务，并收尾私有服务",
        summary: "14:05 与 15:20 的两项主干修复让非交互 run 在适当情况下等待会话树内后台任务，也避免无现成服务时退出后遗留新启动的后台服务。",
        why: "适合用编码 Agent 跑测试、训练或 CI 的人：此前首条回复结束后可能来不及看到后台结果；这与昨日守护进程管道模式是不同改动。作者和评审报告了测试与后台子任务复现；没有通用自动超时，永不结束的后台命令可能令 run 一直等待，连接已有服务时终止 run 也未必停止服务上的任务。权限隔离和回滚并未由这两项改动解决；未本机验证。",
        meta: ["非交互 run · 后台任务", "无通用等待超时", "已有服务与私有服务行为不同"],
        source: "https://github.com/anomalyco/opencode/pull/60699",
        playUrl: "https://github.com/anomalyco/opencode/pull/61564",
        playLabel: "私有服务退出修复 ↗"
      },
      {
        category: "数据库内核 / Linux 内存回收",
        level: "NOV 04 MAIN · 北京时间",
        title: "DuckDB 调整 jemalloc，规避受影响 Linux 内核的数据归零风险",
        summary: "02:36 合入：针对部分 x86-64 Linux 内核中透明大页与 MADV_FREE 的问题，将 DuckDB 内置 jemalloc 的 muzzy_decay_ms 默认值改为 0。",
        why: "适合在 Linux 容器或数据分析环境使用 DuckDB 的人。作者报告特定内核与内存回收条件下中间数据可能静默读为零，并在 Debian 13、RHEL 10 上复现；是否受影响应查发行版内核修复状态，不能认为所有 Linux 或 Windows 环境都中招。作者给出 DUCKDB_JE_MALLOC_CONF=muzzy_decay_ms:0 作为现有版本的配置方式；主干合入不等于已进入稳定发行版，本机未复现。",
        meta: ["Linux x86-64 · THP / MADV_FREE", "中间数据风险 · 检查内核修复", "主干修复 · 发行版状态另查"],
        source: "https://github.com/duckdb/duckdb/pull/28267",
        playUrl: "https://github.com/torvalds/linux/commit/f7491d7c81db0e7c304a7bd757a76d2fbeaff80e",
        playLabel: "Linux 上游修复 ↗"
      },
      {
        category: "浏览器解谜 / 解蛇",
        level: "趣味发现 · 非今日发布",
        title: "Klubok：给缠在一起的小蛇找出场顺序",
        summary: "建议 5–15 分钟：点击一条蛇，让它沿头部方向离开棋盘；先观察挡路的蛇和石头，清空整盘。",
        why: "作者提供电脑鼠标 / 滚轮和手机、平板触控，页面目前显示俄语；源码 MIT。作者说明可安装为离线 PWA，首次访问需要联网，离线和触控本次未实测；账号与费用未核实。进度存在浏览器本地，清理网站数据可能丢失；官方入口可访问，未实际试玩。",
        meta: ["5–15 分钟 · 排序解谜", "MIT · 鼠标 / 触控", "离线为作者说明 · 未试玩"],
        source: "https://github.com/0fuz/klubok",
        sourceLabel: "作者源码 / MIT ↗",
        playUrl: "https://0fuz.github.io/klubok/",
        playLabel: "打开官方游戏 ↗"
      },
      {
        category: "浏览器游戏 / 霓虹弹球",
        level: "趣味发现 · 非今日发布",
        title: "Neon Pinball：把小球打进霓虹轨道",
        summary: "建议 10–15 分钟：操作弹板、碰撞挡板并积累连击；想换口味时还能在同一个街机合集里选别的游戏。",
        why: "作者说明支持键盘、触屏和手柄，免费、无账号，首次访问后可缓存离线；源码 MIT。分数和奖杯保存在本地，清除网站数据可能丢失。官方网页返回成功，但实际操控和离线本次未试玩验证。",
        meta: ["10–15 分钟 · 弹球连击", "MIT · 键盘 / 触屏 / 手柄", "离线为作者说明 · 未试玩"],
        source: "https://github.com/TMHSDigital/GH-Arcade",
        sourceLabel: "街机合集源码 / MIT ↗",
        playUrl: "https://tmhsdigital.github.io/GH-Arcade/games/pinball/",
        playLabel: "打开官方弹球 ↗"
      },
      {
        category: "创意编程 / 互动音画",
        level: "趣味发现 · 非今日发布",
        title: "Aftertouch：画出珊瑚和旋律，再把时间倒回去",
        summary: "建议 5–15 分钟：按住并划动，让珊瑚生长、光点跟随并触发音符；按 R 回溯，再试另一种画法。",
        why: "作者说明支持鼠标和触控，声音需主动开启；源码 MIT，第三方组件许可另看仓库。网页需要先联网，作者另提供单 HTML 离线版本；账号、费用、离线效果本次未实测。官方页面可访问，但没有实际试玩。",
        meta: ["5–15 分钟 · 绘画 / 音符 / 回溯", "源码 MIT · 鼠标 / 触控", "另有离线文件 · 未试玩"],
        source: "https://github.com/NickChaps/aftertouch",
        sourceLabel: "作者源码 / 离线版本 ↗",
        playUrl: "https://nickchaps.github.io/aftertouch/",
        playLabel: "打开官方网页 ↗"
      },
      {
        category: "浏览器游戏 / 即时战略",
        level: "趣味发现 · 非今日发布",
        title: "Voidcall：在 13 KB 的三维世界里指挥作战",
        summary: "建议 15–20 分钟：用鼠标指挥单位、穿过地形并与对手交战；这个小型 WebGL 游戏由作者为游戏挑战制作。",
        why: "适合电脑鼠标操作，网页需要支持 WebGL。源码 MIT，所用 Sonant-X 音频库采用 zlib 许可；账号、费用、手机操作、存档和离线未核实。官方页面可见开始入口，本次未实际试玩。",
        meta: ["15–20 分钟 · 鼠标即时战略", "源码 MIT · 音频库 zlib", "WebGL · 未试玩"],
        source: "https://github.com/phoboslab/voidcall",
        sourceLabel: "作者源码 / MIT ↗",
        playUrl: "https://phoboslab.org/voidcall/",
        playLabel: "打开官方游戏 ↗"
      },
      {
        category: "浏览器游戏 / 单词射击",
        level: "趣味发现 · 非今日发布",
        title: "ZType：打出敌机上的英文单词来开火",
        summary: "建议 5–10 分钟：看到飞来的单词就用键盘输入，把打字练习变成街机射击。",
        why: "官方网页适合电脑键盘，页面有广告与隐私说明。源码授权、账号、费用、手机体验、离线与存档机制未核实；页面可访问，本次没有实际试玩。",
        meta: ["5–10 分钟 · 键盘打字", "官方网页含广告", "源码授权与离线未核实"],
        source: "https://zty.pe/",
        sourceLabel: "打开官方游戏 ↗"
      },
      {
        category: "本地游戏 / 物理沙盒",
        level: "趣味发现 · 非今日发布",
        title: "Algodoo：画出齿轮、弹簧和流体做实验",
        summary: "建议 15–30 分钟：在二维场景里画物体、连上绳索和弹簧，看看它们碰撞或转动时会发生什么。",
        why: "官网提供 Windows / macOS 下载并说明电脑版本免费；iPad 版本的购买条件以官方商店为准。下载前需自行查看官网许可和隐私条款；源码是否开放、账号与离线情况未核实。本次只核验官方下载页，未代为同意条款或安装。",
        meta: ["15–30 分钟 · 二维物理沙盒", "官网提供 Windows / macOS", "源码授权未核 · 未安装"],
        source: "https://www.algodoo.com/",
        sourceLabel: "官方网站 ↗",
        playUrl: "https://www.algodoo.com/download/",
        playLabel: "官方下载页面 ↗"
      }
    ],
    deepDive: {
      title: "SeedVR2 视频超分：让 VAE 切片跟着可用显存变化",
      text: "SeedVR2 的视频 VAE 原先按最小时间切片处理，并把因果缓存送回主机内存；本次 ComfyUI 主干更新先根据当前空闲显存规划编码与解码的时间切片，空间充足且满足条件时让 FP16 缓存留在 GPU，否则回退主机。分块解码的输出也写入中间设备缓冲区，减少在 GPU 上积累帧。作者在 RTX 5090、81 帧、1248×720 的单组 3B 工作流中，分块总耗时由 38.3 秒降至 23.0 秒；非分块由 22.7 秒降至 17.3 秒。结果依赖显存余量、素材和其他节点，既不是统一最低显存，也不保证画质或速度在所有机器上相同。改动在 0.44.0 发布之后才合入；如果愿意测试主干，建议先固定模型、输入帧数和分辨率，对比完整工作流耗时、峰值显存及运动边缘，再决定是否用于长视频。本次未在本机复现。",
      source: "https://github.com/Comfy-Org/ComfyUI/pull/17508"
    },
    noise: "判断而非事实：单张高端显卡上一次视频超分耗时下降，容易被误读成所有消费级显卡都能按同样比例加速；空闲显存、帧数、分块和模型配置都可能改变结果。"
  },
  {
    date: "2026-11-03",
    label: "NOV 03",
    pulse: "今天值得关注的是更可靠地把模型和硬件工具跑起来：大图 VAE 显存预留、VHDL 解析与机器人模型兼容性都有修复，Lattice FPGA 的乘加推断也更完整。研究截止北京时间 11 月 3 日 18:05：10 条技术信号，另附 6 项趣味发现；本地可部署数只统计 8 项有本地运行路径的技术工具，两项机器人兼容性实验均未计入。",
    metrics: [
      { value: "16", label: "今日条目" },
      { value: "8", label: "本地可部署" },
      { value: "2", label: "具身进展" },
      { value: "3", label: "FPGA / EDA" }
    ],
    items: [
      {
        category: "VHDL / GHDL 语法解析",
        level: "NOV 03 UPDATE · 14:37 北京时间",
        title: "GHDL 改善 VHDL 语法树解析与格式化输出",
        summary: "14:37 合入的 pyGHDL DOM 修复补全受约束数组维度、枚举字符字面量、条件运算符和聚合赋值目标等解析或输出，并处理 PSL 默认时钟导致的异常。",
        why: "适合用 VHDL 做源码分析、工具集成或查看设计结构的开发者。作者报告 pyunit 测试为 238 通过、16 项预期失败，并解析多份 OSVVM 源码；这是作者测试，未在本机复现，也不是 FPGA 面积或时序数据。主干新增 pretty 的 --std 08 / 19 选择，不表示完整支持 VHDL-2019；需要匹配 pyVHDLModel 约 0.41.0，部分计时属性更名且类型变化，使用现有脚本前应检查兼容性。",
        meta: ["pyGHDL DOM · VHDL / PSL", "作者测试 238 通过 / 16 预期失败", "主干更新 · 注意 API 变化"],
        source: "https://github.com/ghdl/ghdl/pull/3443"
      },
      {
        category: "具身智能 / VLA 推理兼容",
        level: "NOV 03 UPDATE · 17:30 北京时间",
        title: "LeRobot 修复旧 VLA 检查点在新版 Transformers 下的兼容问题",
        summary: "17:30 合入：适配 Transformers 5.22 的视觉编码器参数路径与缓存接口，处理部分旧模型可能静默漏载视觉权重、SmolVLA 推理报错等问题。",
        why: "适合复核或迁移 Pi0、Pi0.5、Pi0-fast、SmolVLA 等策略的研究者。作者报告在 A100 上运行 12 项 OpenPI 对照测试通过，并检查 5 个 Hub 检查点的视觉权重；另有 2 项 PI0Fast 对照测试在主干中也失败。此次没有新增实体机器人闭环测试、传感器配置或硬件成本，不能当成实机成功率提升；代码 Apache-2.0，具体模型权重、许可和算力门槛需按检查点核实。与早些时候报道的 VLA-JEPA RoPE 兼容开关是不同问题，本机未复现。",
        meta: ["Transformers 5.22 · 视觉权重 / 缓存", "作者测试 A100 · 非实体测试", "权重与许可按模型核实"],
        source: "https://github.com/huggingface/lerobot/pull/5220"
      },
      {
        category: "图像超分 / VAE 显存管理",
        level: "NOV 03 MAIN · 北京时间",
        title: "InvokeAI 修正大图分块 VAE 的工作显存估算",
        summary: "07:33 合入：分块编码和解码不再只按单个图块估价，也考虑拼接整张图需要的额外内存，以减少大图时预留不足或小图时预留过多。",
        why: "适合本地大图修复、超分和分块 VAE 用户。作者在 RTX 4090 默认分配器、SDXL FP32 解码、512 像素分块、8192 像素图像的单例中，测得该操作需求 4.94 GiB；旧预留约为需求的 0.48 倍，新预留约 1.34 倍。这不是完整生成流程的总显存或通用最低配置。测量覆盖至 12288 像素，其他平台和更大尺寸存在外推限制；早期未发布估算器的用户校准需重做。代码 Apache-2.0，模型许可另查；与昨日纯超分模式及前日画布截图优化不同，本机未复现。",
        meta: ["SDXL / FLUX 分块 VAE", "4090 单例：实测需求 4.94 GiB", "工作内存估算 ≠ 整机最低显存"],
        source: "https://github.com/invoke-ai/InvokeAI/pull/9946"
      },
      {
        category: "图像生成 / LoRA 兼容",
        level: "NOV 03 MAIN · 北京时间",
        title: "InvokeAI 修复部分 Qwen-Image LoRA 的识别与映射",
        summary: "14:29 合入：识别带 ComfyUI diffusion_model. 或原生 PEFT base_model.model. 前缀的部分 Qwen-Image LoRA，并在加载时剥离前缀。",
        why: "适合在本地使用 Qwen-Image 编辑或风格 LoRA 的用户。作者在 Windows 11 / CPU 的文件头和元设备检查中，一组样本从 840/840 层无法映射变为 0/840；这不是实际生图质量评测，作者未使用 GPU 生图。纯 attention 的适配器以及 LoKr、LoHa、DoRA 等仍有不支持情况；已被记为 Unknown 的文件需在模型管理器重新识别。代码 Apache-2.0、权重许可另核；这是基础 Qwen-Image，不是 10 月 31 日报道的 Qwen-Image-2.1 LoRA。",
        meta: ["ComfyUI / PEFT 前缀", "作者仅做 CPU 识别与映射测试", "部分适配器仍不支持"],
        source: "https://github.com/invoke-ai/InvokeAI/pull/10061"
      },
      {
        category: "FPGA / Lattice DSP 综合",
        level: "NOV 03 MAIN · 北京时间",
        title: "Yosys 为 Lattice Nexus 增强乘加与四路点积推断",
        summary: "01:25 合入：Nexus 的 c + a×b 模式可推断到 MULTADDSUB36X36，四路 9×9 点积加外部加数可推断到 MULTADDSUB9X9WIDE；同时修复部分信号扇出和单元配置问题。",
        why: "适合在 Lattice Nexus / LIFCL 器件上做滤波、矩阵运算和 FPGA 加速的开发者。提交测试使用 synth_nexus -family lifcl；示例网表分别检查 1 个对应宏单元，并不等于完整设计的物理 DSP 数量、面积或最终频率。实际映射取决于位宽、有符号性、运算结构及工具链版本，PR 没有板上时序结果；建议综合前后对照单元统计并做等价性与布线时序验证。本次是主干修改，不保证已有安装包包含。",
        meta: ["Lattice Nexus / LIFCL · sysDSP", "36×36 乘加 / 四路 9×9", "示例宏单元数 ≠ 板级资源"],
        source: "https://github.com/YosysHQ/yosys/pull/6245"
      },
      {
        category: "FPGA / SystemVerilog 仿真性能",
        level: "NOV 03 MAIN · 北京时间",
        title: "Verilator 可按模块实例分组多线程仿真任务",
        summary: "03:45 合入 threads_group 指令，可让多核或阵列设计中标记模块的各实例尽量集中调度，改善多线程访问相同实例状态时的缓存局部性。",
        why: "适合运行大型多核 SystemVerilog 仿真的开发者。作者在 Xeon Gold 6254、4 线程、RTLMeter 特定测试中，BlackParrot 4×4 获 1.78–1.87 倍、HammerBlade 16×8 获 1.57 倍；单个分组占设计大部分时作者在一台 Mac 上反而测得 0.60 倍。需要 --threads 大于 1、手动选择分组，标记模块不内联；这是软件仿真速度，不是 FPGA 时钟。与昨日三态总线正确性修复不同。",
        meta: ["threads_group · 多线程仿真", "4 线程特定案例最高 1.87×", "分组过大可能变慢"],
        source: "https://github.com/verilator/verilator/pull/8804"
      },
      {
        category: "具身智能 / VLA 世界模型兼容",
        level: "NOV 02 MAIN · 非今日发布",
        title: "LeRobot 给旧 VLA-JEPA 检查点加入 RoPE 兼容开关",
        summary: "11 月 2 日 20:31 合入：旧检查点若在早期旋转位置编码实现下训练，可选择 world_model_rope_legacy 保持旧预测方式；新开关默认关闭。",
        why: "适合继续训练或复核旧 VLA-JEPA 世界模型的研究者。作者在 Jetson Orin NX 上用一个 SO-101 旧微调检查点及其数据的 25 段、200 个窗口离线比较，世界模型 L1 旧方式 1.175、新方式 1.731；这不是实体机器人闭环抓取成功率。数据页标注 SO-101、双摄 640×480 / 30fps，数据 Apache-2.0；LeRobot 代码 Apache-2.0，但引用的检查点本次无法访问、许可未核实，评测脚本尚未公开，硬件成本未给出，当前不能完整复现。与 11 月 1 日 EMA 训练更新不同。",
        meta: ["2 日合入 · 非今日发布", "SO-101 双摄记录 · Jetson 离线评估", "检查点不可核实 · 评测脚本未公开"],
        source: "https://github.com/huggingface/lerobot/pull/5098",
        playUrl: "https://huggingface.co/datasets/ravediamond/so101_bowls_all_trimmed",
        playLabel: "官方数据集 / Apache-2.0 ↗"
      },
      {
        category: "端侧推理 / Apple WebGPU 内存",
        level: "NOV 03 MAIN · 北京时间",
        title: "LiteRT 扩展 Apple WebGPU 的内存映射零复制路径",
        summary: "05:41 合入：在满足缓冲区与内存映射条件时，Apple WebGPU 后端除了已有整数格式，也允许 FP16 / FP32 数据走无需额外复制的导入路径。",
        why: "适合研究 Apple 设备端侧模型加载和 GPU 部署的开发者。该优化有后端、数据类型与内存映射条件，不能推断所有浏览器或模型都受益；原始提交没有给出通用内存节省和耗时数字。LiteRT 代码 Apache-2.0，模型权重许可、系统版本和硬件要求需按实际项目核对；主干提交，未本机测试。",
        meta: ["Apple WebGPU · mmap", "FP16 / FP32 条件路径", "未提供通用性能数字"],
        source: "https://github.com/google-ai-edge/LiteRT/pull/11321"
      },
      {
        category: "编码 Agent / 进程管理",
        level: "NOV 03 MAIN · 北京时间",
        title: "OpenCode 守护进程增加 Unix 管道进程模式",
        summary: "02:27 合入：进程守护组件可以在 Unix 下通过管道运行非交互命令，保留输出重放与订阅，为后续服务重启交接期间保活 shell 命令打基础。",
        why: "适合关注编码 Agent 长任务、日志和失败恢复的人。作者报告 Linux / macOS 的进程与信号测试，包括重启交接、输出重放和子进程终止；当前只是守护组件能力，不应当作所有 shell 命令已自动持久运行的承诺。Windows 支持仍待后续；管道模式 stdin 关闭，也不是终端交互或安全隔离机制。主干提交，未在本机运行。",
        meta: ["Unix 管道 · 非交互命令", "输出重放 / 进程组终止", "Windows 支持待后续"],
        source: "https://github.com/anomalyco/opencode/pull/60697"
      },
      {
        category: "本地 LLM 推理 / OpenCL 量化",
        level: "NOV 03 MAIN · 北京时间",
        title: "llama.cpp 的 OpenCL 后端初步支持 IQ4_XS",
        summary: "13:58 合入 IQ4_XS 量化格式的初步 OpenCL 支持，作者参考了 Adreno 的优化路径；这是 11 月 1 日 IQ3_S / IQ3_XXS 支持之后的另一种格式。",
        why: "适合愿意自行构建并测试手机或电脑 GPU 推理的用户。需要兼容 OpenCL 驱动和对应量化模型，llama.cpp 代码 MIT、模型许可另查；初步支持并不保证所有设备可用，原始提交也没有给出通用显存、精度和速度数据。先用固定输入比较输出质量，再测耗时与内存；主干代码未在本机验证。",
        meta: ["IQ4_XS · OpenCL", "参考 Adreno 路径", "驱动 / 精度 / 速度须实测"],
        source: "https://github.com/ggml-org/llama.cpp/pull/31339"
      },
      {
        category: "浏览器游戏 / 电梯调度",
        level: "趣味发现 · 非今日发布",
        title: "Elevator Saga：自己写程序指挥电梯接客",
        summary: "建议 15–25 分钟：调整 JavaScript 电梯调度逻辑，看看怎样更快接送乘客并通过逐渐变难的关卡。",
        why: "作者提供浏览器游戏和 MIT 源码，适合电脑键盘与鼠标；需要一点 JavaScript 基础。网页首次打开需联网，代码保存在浏览器本地，清除数据前建议自行复制备份。费用、账号、手机操作和离线体验未核实；项目目前不再积极维护，官方页面可访问但本次未实际试玩。",
        meta: ["15–25 分钟 · JavaScript 调度", "源码 MIT · 电脑键鼠", "本地保存代码 · 未试玩"],
        source: "https://github.com/magwo/elevatorsaga",
        sourceLabel: "作者源码 / MIT ↗",
        playUrl: "https://play.elevatorsaga.com/",
        playLabel: "打开官方游戏 ↗"
      },
      {
        category: "浏览器游戏 / 3D 方块解谜",
        level: "趣味发现 · 非今日发布",
        title: "FRAC：在三维井里旋转方块、填满整层",
        summary: "建议 8–15 分钟：移动和翻转立体方块，转动视角观察井底，填满一整层后消除；还可以切换练习模式。",
        why: "作者说明支持电脑键盘及手机、平板触控，需要 WebGL 2；无需账号，公开网页未见付费门槛。源码 GPL-3.0-only，在线游戏首次需要联网，离线安装尚未提供。进度保存在浏览器本地，可导出备份，不同网址的存档不互通；官方入口仅确认可访问，本次未实际试玩。",
        meta: ["8–15 分钟 · 三维旋转消层", "GPL-3.0-only · 键盘 / 触控", "需 WebGL 2 · 未试玩"],
        source: "https://github.com/kariato/frac",
        sourceLabel: "作者源码 / GPL-3.0-only ↗",
        playUrl: "https://kariato.github.io/frac/",
        playLabel: "打开官方游戏 ↗"
      },
      {
        category: "浏览器游戏 / 网络连线解谜",
        level: "趣味发现 · 非今日发布",
        title: "Net：旋转线路，把所有节点连成一张网",
        summary: "建议 5–15 分钟：转动每一格线路，让电脑和中心连通；没有速度压力，可以慢慢排除接错的岔路。",
        why: "Simon Tatham 的官方单机谜题合集提供网页与 Windows 原生版本，合集代码 MIT。网页需 JavaScript / WebAssembly，适合电脑鼠标操作；官方页面提供存档文件下载与恢复，浏览器清缓存前可先备份。费用、账号、手机操作和网页离线未独立实测，本次没有试玩或安装。",
        meta: ["5–15 分钟 · 线路旋转", "MIT · 官方 Windows 版可下载", "支持导出存档 · 未试玩"],
        source: "https://www.chiark.greenend.org.uk/~sgtatham/puzzles/",
        sourceLabel: "官方合集 / 源码与许可 ↗",
        playUrl: "https://www.chiark.greenend.org.uk/~sgtatham/puzzles/js/net.html",
        playLabel: "打开官方网页 ↗"
      },
      {
        category: "创意编程 / 像素小游戏",
        level: "趣味发现 · 非今日发布",
        title: "Playload Arcade：点开一串不到 3 KB 的小游戏",
        summary: "建议 10–20 分钟：先从街机列表挑个赛车、迷宫或推箱子作品玩，再打开编辑器看看小小的代码如何变成游戏。",
        why: "官方页面提供方向键 / WASD、Z / X 和屏幕按钮；压缩 JavaScript 上限 3 KB，作品代码编码在 URL 里，可以保存链接。引擎源码 MIT，社区作品和第三方素材各自的许可需另查；网页首次加载需联网，账号和离线体验未核实。入口可访问，但未实际试玩。",
        meta: ["10–20 分钟 · 街机 / 编辑器", "引擎 MIT · 作品许可另查", "键盘 / 屏幕按钮 · 备份 URL"],
        source: "https://github.com/kitao/playload",
        sourceLabel: "官方引擎源码 / MIT ↗",
        playUrl: "https://kitao.dev/playload/arcade/",
        playLabel: "打开官方街机列表 ↗"
      },
      {
        category: "浏览器游戏 / 三维迷宫",
        level: "趣味发现 · 非今日发布",
        title: "Astray：把一颗小球滚出三维迷宫",
        summary: "建议 5–10 分钟：用方向键或 H / J / K / L 控制小球，找到迷宫出口；想多玩一会儿就继续试下一关。",
        why: "作者提供 WebGL 网页和公开源码，仓库采用 Unlicense；适合电脑键盘。网页需支持 WebGL，作者给出自行下载源码和本地运行方式，但本次没有安装或测试离线；费用、账号与手机操作也未核实。官方入口页面可访问，未实际试玩。",
        meta: ["5–10 分钟 · 方向键 / HJKL", "Unlicense · WebGL", "入口可访问 · 未试玩"],
        source: "https://github.com/wwwtyro/Astray",
        sourceLabel: "作者源码 / Unlicense ↗",
        playUrl: "https://wwwtyro.github.io/Astray/",
        playLabel: "打开官方网页 ↗"
      },
      {
        category: "浏览器游戏 / 迷宫闯关",
        level: "趣味发现 · 非今日发布",
        title: "OpenGames：迷宫之外还有贪吃蛇和记忆翻牌",
        summary: "建议 5–15 分钟：在合集里挑迷宫、贪吃蛇、打地鼠或翻牌；想换口味时随手切到另一款。",
        why: "作者表示合集免费、无需账号，适用于手机和电脑；代码、原始图形及合成音效采用 MIT。首页可访问，但本次检索工具未能打开迷宫子页，实际可玩性、离线和触屏手感未验证，也没有试玩。浏览器保存的记录可能随清缓存丢失。",
        meta: ["5–15 分钟 · 六款网页小游戏", "作者说明免费 / 无账号", "MIT · 迷宫子页未核验"],
        source: "https://github.com/opengames-dev/opengames-dev.github.io",
        sourceLabel: "作者源码 / MIT ↗",
        playUrl: "https://opengames-dev.github.io/",
        playLabel: "打开官方游戏合集 ↗"
      }
    ],
    deepDive: {
      title: "从 RTL 乘加写法到 Lattice Nexus DSP 宏单元",
      text: "Yosys 针对 Nexus 的本次主干更新让更多乘加结构被识别成器件专用单元：最多 36×36 的 c+a×b 可映射为 MULTADDSUB36X36，四组 9×9 乘积加外部加数可映射为 MULTADDSUB9X9WIDE。此前相应乘法可能进 DSP、加法却留在通用逻辑；新推断更有机会把操作放在同一宏中。作者测试通过 synth_nexus -family lifcl 检查对应网表中各有一个目标宏，并增加有关扇出和等价性的测试；这个数量是测试网表的单元计数，不代表任何完整设计的最终 DSP、LUT 使用或布局后频率。位宽、符号扩展、运算顺序和中间结果是否被其他逻辑使用都会影响匹配。建议先用小型 RTL 在固定的 Yosys 版本上综合，比较变更前后的统计和等价性，再针对实际芯片做布局布线与时序分析；本次未在板上复现。",
      source: "https://github.com/YosysHQ/yosys/pull/6245"
    },
    noise: "判断而非事实：一个新 DSP 宏推断或单次仿真加速数字，很容易被理解为设计一定更省资源或板上频率一定更高；真实结果还取决于位宽、符号、布线、时序约束和并行划分。"
  },
  {
    date: "2026-11-02",
    label: "NOV 02",
    pulse: "今天的重点是让本地视觉工具更好用：ComfyUI 修复动态显存下的 FP8 计算，InvokeAI 发布新版画布与量化模型支持；FPGA 仿真和模型工具调用也有具体正确性修复。研究截止北京时间 11 月 2 日 12:10：6 条技术信号，另附 4 个趣味发现。",
    metrics: [
      { value: "10", label: "今日条目" },
      { value: "6", label: "本地可部署" },
      { value: "0", label: "具身进展" },
      { value: "1", label: "FPGA / EDA" }
    ],
    items: [
      {
        category: "图像生成 / FP8 推理加速",
        level: "NOV 02 MAIN · 北京时间",
        title: "ComfyUI 修复动态显存模式下 FP8 意外退回 BF16",
        summary: "12:02 合入修复：动态显存开启时，FP8 路径改用实际转换后的权重类型判断，避免部分 BF16 检查点设置为 fp8_e4m3fn_fast 后仍走 BF16 计算。",
        why: "适合使用动态显存和 FLUX 工作流的本地用户。作者在 RTX 5070 Ti 16GB、FLUX.1 dev、1024²、20 步的单组测试中，开启动态显存由 1.08 提升到 1.73–1.83 迭代/秒；关闭动态显存的对照组约 1.73–1.77，修复前后基本不变。结果不能外推到所有显卡或模型；需支持所选 FP8 路径，权重许可另核。ComfyUI GPL-3.0，主干提交，本机未运行。与昨日 ProRes 导出是不同改动。",
        meta: ["RTX 5070 Ti 16GB · 单组测试", "动态显存 / fp8_e4m3fn_fast", "主干修复 · 非通用加速"],
        source: "https://github.com/Comfy-Org/ComfyUI/pull/16941"
      },
      {
        category: "图像生成 / 量化与超分",
        level: "NOV 02 RELEASE · alpha 预览版",
        title: "InvokeAI 7 alpha 4 把 4 位模型、区域布局和纯超分带进预览版",
        summary: "08:44 发布的 7.0.0 alpha 4 集成 Krea-2 的部分 ComfyUI INT4 ConvRot 格式、FLUX.3 画布区域布局，并加入只运行超分模型、不做去噪的模式。",
        why: "适合愿意测试预览版、本地生图与修图的人；这是昨日 INT8 传输优化、10 月 31 日 FLUX.3 接入之后的版本化进展。作者在 RX 9060 XT 16GB 的特定 1024² / 8 步案例中，INT4 模型约 34.7–34.9 秒/图，部分常驻 INT8 为 42.1–48.1 秒；收益主要来自模型更容易完整装入显存，INT4 每步仍需解包，不代表计算更快。6.4 GiB 是所测 transformer 常驻量，不是整套工作流最低显存。FLUX.3 区域是图层绘制内容的外接矩形，非精确蒙版。代码 Apache-2.0，模型权重许可各自核对；未在本机复现。",
        meta: ["7.0.0 alpha 4 · 预览版", "INT4 常驻量不等于总显存", "纯超分模式 · 许可按模型核对"],
        source: "https://github.com/invoke-ai/InvokeAI/releases/tag/v7.0.0-alpha.4",
        playUrl: "https://github.com/invoke-ai/InvokeAI/pull/9817",
        playLabel: "INT4 格式与作者测试 ↗"
      },
      {
        category: "图像工作流 / 矢量画布",
        level: "NOV 02 RELEASE · 稳定版",
        title: "InvokeAI 6.14.3 增加可编辑矢量图层",
        summary: "07:58 发布的 6.14.3 为画布增加可编辑形状和曲线图层，可按需要栅格化后用于图生图；同时修复服务中断后部分下载无法重新开始的问题。",
        why: "适合想先摆形状、再将结果送进本地生成工作流的用户。该稳定版与 7 alpha 是不同版本线，不应假设两者功能完全相同；生成所需显卡、内存和许可取决于所用模型。代码 Apache-2.0，本机未安装或验证下载恢复；更新前先保存画布与配置。",
        meta: ["6.14.3 稳定版", "矢量图层 → 栅格化 → 图生图", "下载重启修复 · 未本机测试"],
        source: "https://github.com/invoke-ai/InvokeAI/releases/tag/v6.14.3"
      },
      {
        category: "FPGA / SystemVerilog 仿真",
        level: "NOV 01 MAIN · 非今日发布",
        title: "Verilator 修复总线上拉与逐位上拉混用的求值",
        summary: "11 月 1 日 21:36 合入：此前 tri1 总线叠加逐位 pullup 时，没有单独上拉的位可能错误变成 0；示例中的 7 位总线应为 7'h7f，却得到 7'h08。",
        why: "适合验证三态总线、上拉或开漏接口的 RTL 开发者；变更从总线默认上拉/下拉值出发，再应用逐位设置，并增加回归用例。Verilator 可在本地用 CPU 构建，LGPL-3.0 / Artistic-2.0；建议对正反方向的索引和驱动/高阻状态做回归对照。这是仿真正确性，昨天报道的是循环展开编译性能；没有器件、综合资源或板级时序数据。",
        meta: ["1 日合入 · 非今日发布", "tri1 / pullup · 仿真正确性", "无 FPGA 板级结果"],
        source: "https://github.com/verilator/verilator/pull/8939"
      },
      {
        category: "LLM 推理服务 / 工具调用",
        level: "NOV 02 MAIN · 北京时间",
        title: "vLLM 修复 FunctionGemma 工具参数丢失和流式 JSON",
        summary: "11:27 合入：FunctionGemma 解析器现在处理数字、布尔值、数组和嵌套对象，并修复多参数流式响应及无参数调用的 JSON 拼接。",
        why: "适合自托管小模型、实验工具调用的开发者。作者报告 CPU 解析器 42 项及 H200 服务端 7 项测试通过；服务测试固定了部分输出，检验的是解析与服务行为，不是模型自主选工具的可靠率。作者仍记录大 stream_interval 下可能丢函数名的边界问题；权限、隔离、超时与失败恢复仍需另测。vLLM Apache-2.0，模型许可另查。本次针对 FunctionGemma，与昨日 HYV4 参数名修复不同。",
        meta: ["FunctionGemma · 数字 / 布尔 / 数组", "作者：CPU 42 项、H200 7 项通过", "极大分块间隔仍有边界限制"],
        source: "https://github.com/vllm-project/vllm/pull/63992"
      },
      {
        category: "本地 LLM 推理 / AMD ROCm",
        level: "NOV 02 MAIN · 北京时间",
        title: "vLLM 修复 RDNA 量化矩阵乘法的大尺寸地址溢出",
        summary: "12:06 合入针对 gfx11 / gfx12 的 W4A16 内核修复：大矩阵的行偏移改用 64 位，避免超过 32 位范围时触发显存访问错误或产生 NaN。",
        why: "适合在兼容 AMD 显卡与 ROCm 环境上部署量化模型的用户。作者在 Radeon R9700 / gfx1201 的两组大尺寸测试中复现错误并验证修复；现有 CI 没有覆盖 gfx11 / gfx12 的测试池，通用显存门槛与运行速度没有给出。该提交修的是特定大矩阵正确性，不代表所有 ROCm 模型都会更快；主干代码，本机未运行。",
        meta: ["RDNA gfx11 / gfx12 · W4A16", "作者 R9700 实测 · CI 覆盖缺口", "大矩阵地址正确性修复"],
        source: "https://github.com/vllm-project/vllm/pull/64614"
      },
      {
        category: "浏览器游戏 / 编程解谜",
        level: "趣味发现 · 非今日发布",
        title: "Untrusted：改关卡里的 JavaScript 帮角色逃出去",
        summary: "建议 15–25 分钟：屏幕一边是地图，一边是可编辑代码；试着改一小段脚本，给角色打开一条路。喜欢逐步发现规则的人可以先不看攻略。",
        why: "官方网页可打开，建议电脑键盘和鼠标；需要浏览器 JavaScript，手机操作、账号及离线体验未实测。作者公开源码和音乐，非商业使用按 CC BY-NC-SA 3.0，商业用途需另行授权，因此不能当作无限制开源许可。网页有自愿捐款入口；未实际试玩，进度请留意备份。",
        meta: ["15–25 分钟 · 代码闯关", "源码可见 · 非商业许可", "页面可访问 · 未实际试玩"],
        source: "https://github.com/AlexNisnevich/untrusted",
        sourceLabel: "作者源码 / 许可说明 ↗",
        playUrl: "https://untrustedgame.com/",
        playLabel: "官方网页入口 ↗"
      },
      {
        category: "本地游戏 / 编程增量",
        level: "趣味发现 · 非今日发布",
        title: "Bitburner：写脚本自动推进赛博朋克世界",
        summary: "建议先玩 20–30 分钟：从游戏里的终端和少量命令开始，逐渐用 JavaScript 脚本自动完成任务；不熟悉编程也可以先试基础玩法。",
        why: "官方提供浏览器版和 Steam 版，Steam 页面标注免费；Steam 安装需要其平台账号。适合桌面键盘，网页首次加载需联网，离线、手机与网页账号要求未实测。源码许可证为 Apache-2.0 加 Commons Clause，包含销售限制，不能简写成普通 Apache 开源许可；未安装或试玩，注意导出备份存档。",
        meta: ["20–30 分钟起 · JavaScript / 终端", "Steam 免费 · 需平台账号安装", "源码含 Commons Clause 限制"],
        source: "https://github.com/bitburner-official/bitburner-src",
        sourceLabel: "官方源码 / 完整许可 ↗",
        playUrl: "https://bitburner-official.github.io/",
        playLabel: "官方浏览器版 ↗"
      },
      {
        category: "浏览器游戏 / 六边形消除",
        level: "趣味发现 · 非今日发布",
        title: "Hextris：转动六边形，把同色方块接在一起",
        summary: "建议 5–10 分钟：转动中央六边形，让落下的同色方块相邻消除；节奏会越来越快，适合短暂休息时挑战一下。",
        why: "作者提供浏览器版和 GPL-3.0-or-later 源码。官方两个网页入口在本次检索中均返回 502，因此目前不能确认你的网络能否打开；键盘/触屏兼容、费用、账号和离线体验未实测，也未实际试玩。浏览器本地记录可能因清缓存丢失。",
        meta: ["5–10 分钟 · 旋转消除", "GPL-3.0-or-later 源码", "官方页面本次返回 502"],
        source: "https://github.com/Hextris/hextris",
        sourceLabel: "官方源码 / GPL-3.0-or-later ↗",
        playUrl: "https://hextris.github.io/hextris/",
        playLabel: "官方网页入口（本次返回 502） ↗"
      },
      {
        category: "互动网站 / 荒诞选择",
        level: "趣味发现 · 非今日发布",
        title: "Absurd Trolley Problems：把经典选择题越拧越离谱",
        summary: "建议 5–10 分钟：每关看一辆小电车要往哪条轨道走，然后作出选择；题目会不断增加奇怪的条件，轻松体验就好。",
        why: "Neal.fun 官方网页可访问，界面以点击选择为主；源码和授权未确认，不能视作开源。网页首次打开需要联网；账号、费用、手机触控及离线能力未独立核实。本次只检查到页面，没有实际操作；内容涉及卡通式伤亡情境。",
        meta: ["5–10 分钟 · 点击选择", "网页互动 · 源码未确认", "卡通式伤亡情境 · 未试玩"],
        source: "https://neal.fun/absurd-trolley-problems/",
        sourceLabel: "官方互动页面 ↗",
        playUrl: "https://neal.fun/absurd-trolley-problems/",
        playLabel: "打开互动页面 ↗"
      }
    ],
    deepDive: {
      title: "FP8 选项开了，为什么实际可能仍在用 BF16？",
      text: "动态显存模式会让部分权重先留在 CPU，真正送到 GPU 时才按目标精度转换。ComfyUI 此前检查的是仍在内存里的原始 BF16 权重类型，因此即使工作流选择 fp8_e4m3fn_fast，也可能错过 FP8 矩阵乘法并回退到 BF16。新提交在选择路径时读取目标转换类型；关闭动态显存时保持原有判断。作者用 RTX 5070 Ti 16GB、FLUX.1 dev、1024² / 20 步测得动态显存从 1.08 到 1.73–1.83 迭代/秒；这是特定工作流、驱动与硬件下的作者结果，不是通用承诺。用户可固定模型、种子、分辨率和步数，对比升级前后的迭代速度、峰值显存与图像效果，并留意对应 FP8 硬件和模型许可。主干修复不意味着所有现有安装包都已更新，本机未复现。",
      source: "https://github.com/Comfy-Org/ComfyUI/pull/16941"
    },
    noise: "判断而非事实：看到‘4 位’或一次大幅提速，很容易期待任何电脑都能更快生图。但量化可能主要节省的是权重常驻显存；是否提速还取决于解包开销、PCIe 传输、显卡内核和整体工作流。"
  },
  {
    date: "2026-11-01",
    label: "NOV 01",
    pulse: "今天的信号集中在把现有工具磨得更实用：本地生图的显存换算和大画布处理更省开销，视频导出更灵活，RTL 仿真和移动端量化也有具体改动。研究截止北京时间 11 月 1 日 21:40：7 条技术信号，另附 4 个可选趣味发现；本地运行不代表普通电脑都能开箱即用。",
    metrics: [
      { value: "11", label: "今日条目" },
      { value: "8", label: "本地可部署" },
      { value: "1", label: "具身进展" },
      { value: "1", label: "FPGA / EDA" }
    ],
    items: [
      {
        category: "图像生成 / 推理加速",
        level: "NOV 01 MAIN · 北京时间",
        title: "InvokeAI 优化 INT8 权重从内存搬到显卡的路径",
        summary: "10:25 合入：对适用的 INT8 权重，先以压缩格式从 CPU 传到 GPU，再在显卡上转换计算精度，减少部分卸载模型时的数据传输。",
        why: "适合显存装不下完整模型、需要 CPU 内存辅助的生图用户。作者 Windows / RTX 4090 的一组 Krea-2 Turbo、1024²、8 步测试中，24% 常驻显存时从 56.5 秒降到 20.2 秒；这是特定模型与配置，非通用提速。适用 tensorwise / convrot INT8 路径，模型完全常驻显存时路径不变；作者称输出像素一致，峰值预留显存可能略增。Apache-2.0 代码，权重许可另查；主干更新，本机未复现。与昨日 FLUX.3 模型接入是不同改动。",
        meta: ["INT8 · CPU / GPU 卸载", "4090 单组：56.5 → 20.2 秒", "速度与显存取决于模型和总线"],
        source: "https://github.com/invoke-ai/InvokeAI/pull/9845"
      },
      {
        category: "视频工作流 / 编码导出",
        level: "NOV 01 MAIN · 北京时间",
        title: "ComfyUI 增加 ProRes 导出和色度采样选择",
        summary: "11:00 合入视频导出选项：ProRes 可输出到 MOV / MKV，编码可选 4:4:4、4:2:2、4:2:0 等色度采样；不支持的组合会回退并提示。",
        why: "适合想把本地生成视频送进剪辑或调色工作流的用户。需要本机 FFmpeg 有对应编码器；4:4:4 有助于保留后续处理的色度信息，但不能恢复源视频已丢失的细节，也不保证文件更小。ComfyUI GPL-3.0；格式与位深需按具体编码器验证，本机未导出。与昨日 VAE 精度节点是不同更新。",
        meta: ["ProRes · MOV / MKV", "色度采样可选 · 需要编码器", "主干更新 · 输出效果待实测"],
        source: "https://github.com/Comfy-Org/ComfyUI/pull/17463"
      },
      {
        category: "图像工作流 / 画布内存",
        level: "NOV 01 MAIN · 北京时间",
        title: "InvokeAI 截取大画布时减少不必要的完整图层复制",
        summary: "15:58 合入画布截图内存优化：满足条件的已驻留、未旋转图层只复制画框覆盖区域，避免处理小截图时把整个大图层再复制一次。",
        why: "适合使用大画布、局部重绘或截图的用户。作者的模拟案例是 12000×8000 图层截取 1024² 区域，报告跟踪的栅格内存约 394 MiB；测试使用模拟接口，不是实际 GPU 基准。旋转、缩放、冷加载或被驱逐的图层仍可能走完整路径。Apache-2.0；与今天 INT8 权重搬运是两个独立改动。",
        meta: ["大画布 · 局部截图", "作者模拟内存约 394 MiB", "冷加载 / 变换图层有限制"],
        source: "https://github.com/invoke-ai/InvokeAI/pull/10090"
      },
      {
        category: "FPGA / SystemVerilog 仿真",
        level: "NOV 01 MAIN · 北京时间",
        title: "Verilator 减少超大嵌套循环展开的编译开销",
        summary: "21:35 合入循环展开优化：在已知循环下标时更早判断展开限制，避免为复杂嵌套循环建立大量最终不会保留的中间语法树。",
        why: "适合编译含大型循环的 SystemVerilog 验证环境。作者给出的一个案例中，V3Unroll 阶段由 10.4 秒降到 0.61 秒，整体由 61.2 秒降到 50.8 秒，生成代码相同；具体收益取决于设计和展开设置。这是本地 CPU 编译性能，不能当成 FPGA 时序或仿真运行速度提升；LGPL-3.0 / Artistic-2.0。本次是继昨日嵌套循环常量替换正确性修复之后的新性能改动。",
        meta: ["嵌套循环 · 编译阶段", "单案例总编译：61.2 → 50.8 秒", "没有板级资源或时序数据"],
        source: "https://github.com/verilator/verilator/pull/8986"
      },
      {
        category: "具身智能 / 机器人训练",
        level: "OCT 30 MAIN · 非今日发布",
        title: "LeRobot 加入可选 EMA 权重训练与独立检查点",
        summary: "10 月 30 日 23:27 合入指数滑动平均（EMA）训练选项，可配置更新策略并单独保存 EMA 模型与训练状态，默认关闭。",
        why: "适合训练机器人策略、比较权重平滑效果的研究者；作者报告在 4×A800 环境及 LIBERO / PushT 仿真中测试，不能视为真实机器人成功率提升。代码 Apache-2.0；没有本次新增实机平台、传感器、权重或数据集，硬件和成本依具体策略而定。旧格式 ema_state.pt 不再读取，恢复旧训练时 EMA 会从恢复后的权重重新开始并给出提示；先备份检查点。与昨日 rollout 状态日志是不同进展。",
        meta: ["30 日合入 · 非今日发布", "EMA 默认关闭 · 仿真测试", "旧 EMA 状态恢复方式改变"],
        source: "https://github.com/huggingface/lerobot/pull/5117"
      },
      {
        category: "本地 LLM 推理 / 移动端量化",
        level: "NOV 01 MAIN · 北京时间",
        title: "llama.cpp 扩展 OpenCL 量化并修复部分 Hexagon 步幅",
        summary: "13:26 合入 OpenCL 的 IQ3_S / IQ3_XXS 初步支持；07:49 合入一项 Hexagon DMA 步幅修复，处理超出 24 位范围的相关路径。",
        why: "适合愿意自行构建、测试本地推理和手机 DSP 的开发者；IQ3 是继昨日 IQ1_S / IQ1_M 支持之后新增的格式，作者参考 Adreno 优化。Hexagon 修复针对兼容的 v75 及更新设备，不代表所有手机都能用。运行时 MIT，模型许可另查；设备驱动、模型质量、速度和内存均需实测，低比特不自动等于更快。",
        meta: ["IQ3_S / IQ3_XXS · OpenCL", "Hexagon v75+ 特定步幅修复", "主干代码 · 驱动和质量须验证"],
        source: "https://github.com/ggml-org/llama.cpp/pull/31338",
        playUrl: "https://github.com/ggml-org/llama.cpp/pull/31442",
        playLabel: "Hexagon 修复原始提交 ↗"
      },
      {
        category: "LLM 推理服务 / 工具调用",
        level: "NOV 01 MAIN · 北京时间",
        title: "vLLM 修复 HYV4 流式工具参数名称中的空白",
        summary: "04:28 合入解析器修复，在完整和分块流式参数中保留模式定义里参数名称的空白，避免规范化后不同键发生混淆。",
        why: "适合自托管 HYV4 兼容模型并使用工具调用的工程师；这是继昨日 Qwen3 流式参数重复解析优化后，针对另一解析器的正确性修复。作者增加参数类型、名称碰撞和分块测试；不等于 Agent 已可靠或安全。vLLM Apache-2.0，部署资源取决于模型；仍应验证权限、超时、隔离和失败恢复。本机未部署。",
        meta: ["HYV4 · 流式工具参数", "名称空白与碰撞回归", "主干修复 · 不代表 Agent 可靠"],
        source: "https://github.com/vllm-project/vllm/pull/61542"
      },
      {
        category: "电路解谜 / 数字逻辑",
        level: "趣味发现 · 非今日发布",
        title: "AND_GAME：拖逻辑门，拼出会工作的电路",
        summary: "建议 10–20 分钟：从 NOT 门开始，把逻辑门拖进空位并连线，逐步尝试触发器、交通灯等电路关卡。",
        why: "作者提供浏览器入口和本地网页文件，源码可查看，但仓库未找到明确开源许可证，使用与再分发权利待确认。适合电脑鼠标操作；账号、费用、手机和离线体验未核实。官方入口页面可访问，但未实际试玩；浏览器本地进度可能被清除。",
        meta: ["10–20 分钟 · 逻辑门拖拽", "源码可见 · 授权未确认", "官方入口可访问 · 未试玩"],
        source: "https://github.com/MaozEpstein/AND_GAME",
        sourceLabel: "官方源码 / 授权待确认 ↗",
        playUrl: "https://maozepstein.github.io/AND_GAME/",
        playLabel: "作者试玩入口 ↗"
      },
      {
        category: "物理沙盒 / 电路建造",
        level: "趣味发现 · 非今日发布",
        title: "Principia：用电路和物理零件造小机器",
        summary: "建议 15–30 分钟：拼装齿轮、开关和电子元件，试着让机器人动起来，或者打开社区制作的物理关卡。",
        why: "开源项目有 Windows、Linux 和 Android 官方下载；Windows 提供免安装版，网页版仍属实验性。电脑以鼠标为主，手机触控、账号要求与离线运行本次未实测；社区关卡需要联网。源码采用项目列出的多项许可，具体见仓库 LICENSE；建议先备份自己的存档。未安装或试玩。",
        meta: ["15–30 分钟 · 物理与电路", "Windows / Linux / Android 下载", "网页版实验性 · 许可详见仓库"],
        source: "https://github.com/Bithack/principia",
        sourceLabel: "官方源码 / LICENSE ↗",
        playUrl: "https://principia-web.se/download",
        playLabel: "官方试玩与下载 ↗"
      },
      {
        category: "浏览器游戏 / 光学解谜",
        level: "趣味发现 · 非今日发布",
        title: "Quantum Game 旧版：摆镜子引导光子",
        summary: "建议 10–20 分钟：在网格里放置镜子和其他光学元件，引导光子通过关卡，试试看叠加和测量会怎样影响路线。",
        why: "这是 2014–2016 年的经典版本，作者提供旧版官方网页和 MIT 源码；新版是另外的产品，不能把旧仓库授权套到新版。网页需先联网，账号、收费、手机操作与离线使用未核实；本次未实际试玩，旧版已不再维护。浏览器存档可能被清除。",
        meta: ["10–20 分钟 · 浏览器解谜", "旧版源码 MIT · 已停止维护", "账号 / 手机 / 离线待核实"],
        source: "https://github.com/stared/quantum-game",
        sourceLabel: "旧版官方源码 / MIT ↗",
        playUrl: "https://v2016.quantumgame.io/",
        playLabel: "旧版官方游戏入口 ↗"
      },
      {
        category: "浏览器游戏 / 回合沙盒",
        level: "趣味发现 · 非今日发布",
        title: "Exploratron：在回合制小世界里摸索规则",
        summary: "建议 10–20 分钟：在回合制地图里探索和试验，让简单机制相互作用，观察会冒出什么意外局面。",
        why: "作者提供 WebAssembly 网页版和 Windows / Linux 源码构建方式；仓库源码可查看，但未找到明确许可证，不能据此断言拥有开源使用权。官方网页本次未能打开，键盘、手机、费用、账号和离线体验未核实；本次没有安装或试玩。",
        meta: ["10–20 分钟 · 回合制探索", "源码可见 · 授权未确认", "网页入口本次未能验证"],
        source: "https://github.com/achoum/exploratron",
        sourceLabel: "官方源码 / 授权待确认 ↗",
        playUrl: "https://achoum.github.io/exploratron/",
        playLabel: "官方网页入口（可用性待确认） ↗"
      }
    ],
    deepDive: {
      title: "本地生图为什么会卡在显存与内存之间？",
      text: "显存不足时，生图工具可能把部分权重留在 CPU 内存，需要使用时再搬到显卡。InvokeAI 此次对部分 INT8 路径调整顺序：先搬运压缩权重，再在 GPU 上转为计算精度，从而减少 PCIe 上传的数据量；完全常驻显存的模型不会获得同样收益。作者在 RTX 4090 的特定 Krea-2 Turbo 测试中，24% 常驻时 56.5 秒降到 20.2 秒，而另一台 AMD 显卡、不同常驻比例的收益较小；不能按此保证任何机器的速度。作者称结果像素一致，峰值预留显存可能略有增加，其他量化路径也不一定受益。建议固定模型、分辨率、步数和种子，记录生成时间、系统内存与峰值显存，再比较升级前后图像；核对模型权重许可。该提交尚未在本机复现。",
      source: "https://github.com/invoke-ai/InvokeAI/pull/9845"
    },
    noise: "判断而非事实：单一硬件上的大幅提速很容易被看成所有生图用户都能获得的收益；实际瓶颈可能是传输、计算或显存，模型常驻比例和量化方式不同，结果也可能完全不同。"
  },
  {
    date: "2026-10-31",
    label: "OCT 31",
    pulse: "今天值得关注的是实用兼容性：本地图像工作流接上新模型和 LoRA，视频超分增加云端入口，HDL 仿真与机器人运行监测也有可核验的改进。研究截止北京时间 10 月 31 日 11:22：9 条技术信号，另附 4 项趣味发现。9 项按本期推荐方式计为本地可部署：8 项技术工具和可下载离线版的 BeepBox；其中部分需要专业 GPU，不代表普通电脑都能运行。",
    metrics: [
      { value: "13", label: "今日条目" },
      { value: "9", label: "本地可部署" },
      { value: "1", label: "具身进展" },
      { value: "1", label: "FPGA / EDA" }
    ],
    items: [
      {
        category: "图像生成 / 本地工作流",
        level: "OCT 31 MAIN · 北京时间",
        title: "InvokeAI 接入 FLUX.3 Image Klein 和 Klein Base",
        summary: "11:08 合入两个 FLUX.3 Image 变体的生成与编辑工作流：Klein 默认 16 步、不使用 CFG；Base 默认 50 步、CFG 3.5 并支持负面提示。两者支持文字生成和最多 10 张参考图编辑。",
        why: "适合有独显、想在 InvokeAI 里试本地图像生成和参考图编辑的人。作者在 Windows / RTX 4090、1024² 测得 Klein 文生图约 15 秒；12 GB 最低显存只是项目方估计，不是保证。当前支持 Diffusers、BF16 单文件和 GGUF；FP8、INT8、NVFP4 单文件及 LoRA 仍列为后续工作。InvokeAI 代码 Apache-2.0；官方 Klein 权重采用 FLUX Kommunity License，商用须核对具体资格与条款。相较此前 FLUX.3 相关报道，这是 InvokeAI 的新接入；主干提交，未本机复现。",
        meta: ["InvokeAI · 图像生成 / 编辑", "RTX 4090 单案例 · 12GB 为估计", "GGUF 可用 · 权重许可另核"],
        source: "https://github.com/invoke-ai/InvokeAI/pull/9883",
        playUrl: "https://huggingface.co/black-forest-labs/flux-3-image-klein",
        playLabel: "官方模型卡 / 许可 ↗"
      },
      {
        category: "图像生成 / LoRA 兼容",
        level: "OCT 31 MAIN · 北京时间",
        title: "InvokeAI 增加 Qwen-Image-2.1 的 LoRA 加载",
        summary: "05:01 合入 Qwen-Image-2.1 的 LoRA 加载及识别，覆盖常见 ComfyUI、Diffusers / PEFT 和 Kohya 前缀；不支持的层或不能正确拆分的布局会被拒绝，避免悄悄只加载一部分。",
        why: "适合已有 Qwen-Image-2.1、想试风格或加速 LoRA 的本地用户；它是对现有模型的工具支持，不是新模型发布。作者在 RTX 4090 测试 BF16、GGUF 和 INT8 的特定工作流，但没有通用显存门槛；部分 LoKR / LyCORIS 布局不支持，少数权重存在模型识别歧义。代码 Apache-2.0，Qwen-Image-2.1 权重受 Qwen Research License 约束，研究与评估以外的用途须先核对授权。",
        meta: ["Qwen-Image-2.1 · 多种 LoRA 布局", "不兼容层会拒绝 · 主干提交", "模型权重为研究许可"],
        source: "https://github.com/invoke-ai/InvokeAI/pull/9793",
        playUrl: "https://huggingface.co/Qwen/Qwen-Image-2.1",
        playLabel: "官方模型卡 / 许可 ↗"
      },
      {
        category: "图像工作流 / VAE 精度",
        level: "OCT 31 MAIN · 北京时间",
        title: "ComfyUI 新增 VAE 计算精度节点",
        summary: "09:05 合入 VAE Compute Dtype 节点，可在单独工作流分支中选择 default、FP32、FP16 或 BF16，影响 VAE 编码和解码时的计算精度。",
        why: "适合排查图片颜色、精度或显存问题的工作流作者；它不保证任何模型在低精度下画质不变或一定省显存。需先确认显卡、驱动和模型支持所选精度，固定输入比较输出与峰值显存。ComfyUI GPL-3.0，模型许可另查；与 30 日 MiniMax-H3 上下文窗口是不同功能。该节点在主干，未在本机实测。",
        meta: ["VAE 编码 / 解码", "default / FP32 / FP16 / BF16", "精度、显存效果按模型实测"],
        source: "https://github.com/Comfy-Org/ComfyUI/pull/17450"
      },
      {
        category: "视频超分 / 云端节点",
        level: "OCT 31 MAIN · 北京时间",
        title: "ComfyUI 新增 Pruna P-Video Upscale 合作节点",
        summary: "10:14 合入视频超分 API 节点，可选择 720p、1080p、2K 或 4K 目标，输入视频大小上限 512 MiB；还可选择帧率，超过源帧率时涉及插帧。",
        why: "适合已使用 ComfyUI 且愿意调用云服务的视频创作者；这是合作 API 节点，不是免费本地超分权重。提交说明需要计费，节点提示高于 30 fps 的输出费用翻倍；确切价格和当前额度请先看官方价格。视频需发送给服务方，注意素材权限与隐私；长视频有分辨率相关长度限制，未在本机上传或测试效果。",
        meta: ["在线 API · 720p / 1080p / 2K / 4K", "最大 512 MiB · 具体价格另查", "高于 30 fps 按节点提示加倍计费"],
        source: "https://github.com/Comfy-Org/ComfyUI/pull/17443",
        playUrl: "https://docs.pruna.ai/en/stable/docs_pruna_endpoints/performance_models/p-video-upscale.html",
        playLabel: "服务方官方文档 ↗"
      },
      {
        category: "FPGA / SystemVerilog 仿真",
        level: "OCT 31 MAIN · 北京时间",
        title: "Verilator 修复嵌套循环展开时的错误常量替换",
        summary: "02:17 合入嵌套循环展开修复：此前内层循环展开后的语句可能被外层展开器再次处理，导致较早的读取被后来赋值的常量错误替换。",
        why: "适合使用复杂 SystemVerilog testbench 或循环生成逻辑的工程师。Verilator 可在本地 Linux / WSL 用 CPU 构建，采用 LGPL-3.0 / Artistic-2.0；建议固定版本，加入先读后写的嵌套循环回归并与参考仿真器对照。这是逻辑正确性问题，与 30 日 dumpvars 事件波形修复不同；没有 FPGA 器件、综合面积或板上时序结论，本次未运行测试。",
        meta: ["嵌套循环展开 · 主干修复", "读取顺序 / 常量传播", "无板级资源或频率数据"],
        source: "https://github.com/verilator/verilator/pull/8980"
      },
      {
        category: "具身智能 / 运行监测",
        level: "OCT 31 MAIN · 北京时间",
        title: "LeRobot 在 rollout 中周期报告频率、延迟和内存",
        summary: "00:21 合入运行状态日志：默认每 5 秒报告控制循环频率、超出时间预算、饥饿次数、推理延迟和可用内存；可通过 status_interval_s 调整，设为 0 可关闭。",
        why: "适合观察机器人控制是否跟得上目标频率的研究者。作者报告相关测试 225 通过、1 跳过，但明确没有做真机 rollout 或真实 CUDA 采样基准；日志示例不是实机成绩。监测随控制循环运行、阻塞时也会暂停，采样本身有开销；远程路径和设备内存含义不同。代码 Apache-2.0，平台、摄像头、权重及硬件成本取决于所用机器人；这是继 30 日连接顺序修复后的新功能，不是安全认证。",
        meta: ["默认 5 秒 · 频率 / 延迟 / 内存", "作者测试 225 通过，1 跳过", "无新增实机基准"],
        source: "https://github.com/huggingface/lerobot/pull/5156"
      },
      {
        category: "本地语音 / 量化模型",
        level: "OCT 30 MAIN · 非今日发布",
        title: "llama.cpp 放开 LFM3 音频解码器的部分量化限制",
        summary: "10 月 30 日 18:52 合入量化规则调整。作者给出的 LFM3-Audio-2B Q4_K_M mmproj 示例由 222.2 MB 降至 172.4 MB；这是单个投影文件大小，不是整套模型的内存占用。",
        why: "适合研究本地语音对话和低内存部署的人；这是 28 日实时语音接口之后针对音频解码器的新增量化进展。llama.cpp MIT，LFM3 权重使用 LFM Open License，条款需单独核对。模型主体、上下文和系统仍占额外内存；音质、延迟及运行方式取决于量化文件与设备，PR 未给出通用音质结论，本机未生成量化权重。",
        meta: ["30 日提交 · 非今日发布", "Q4_K_M mmproj：222.2 → 172.4 MB", "文件大小 ≠ 总运行内存"],
        source: "https://github.com/ggml-org/llama.cpp/pull/31386"
      },
      {
        category: "本地 LLM 推理 / OpenCL 量化",
        level: "OCT 31 MAIN · 北京时间",
        title: "llama.cpp 的 OpenCL 后端初步支持 IQ1_S / IQ1_M",
        summary: "01:43 合入 IQ1_S 和 IQ1_M 的初步 OpenCL 量化支持，作者指出参考了 Adreno 路径。与 30 日的 Q2_0 支持是不同量化格式。",
        why: "适合愿意自行构建、验证手机或电脑 OpenCL 推理的开发者。llama.cpp MIT；需要兼容驱动和对应量化模型。低比特并不自动意味着速度提升或质量足够，作者没有给出通用显存、精度和性能数据；建议先用固定提示比较 CPU 输出及模型质量，再测设备内存和速度。主干支持不代表现有安装包已包含。",
        meta: ["IQ1_S / IQ1_M · OpenCL", "参考 Adreno 优化 · 主干提交", "精度和速度须自行验证"],
        source: "https://github.com/ggml-org/llama.cpp/pull/31341"
      },
      {
        category: "LLM 推理服务 / 工具调用",
        level: "OCT 31 MAIN · 北京时间",
        title: "vLLM 减少 Qwen3 流式工具调用参数的重复解析",
        summary: "09:51 合入解析器更新：已结束的工具参数只解析一次，降低异常长、重复参数流对 API 事件循环的压力；作者通过输出一致性测试和特定服务器场景复现问题。",
        why: "适合自托管模型、让 Agent 频繁调用工具的工程师。作者的高负载服务器案例采用 Qwen3-Coder-30B-A3B 和单张 H200，不能当作其他模型的通用速度提升；其中一些解析器 CI 作业当时关闭，PR 报告了本地测试与同基线错误。vLLM Apache-2.0；更新后仍需测超长工具调用、权限、超时和失败恢复，不把解析优化等同 Agent 可靠性。与 30 日结构化输出草稿 token 修复不同。",
        meta: ["Qwen3 流式工具参数", "特定测试可减轻事件循环压力", "服务器环境 · CI 覆盖有限制"],
        source: "https://github.com/vllm-project/vllm/pull/64675"
      },
      {
        category: "电路解谜 / 数字逻辑",
        level: "趣味发现 · 非今日发布",
        title: "Simten：从一个 NAND 门拼到 4 位 CPU",
        summary: "建议先玩 15–25 分钟：从简单逻辑门开始，通过一关关的电路组合逐步搭出加法器、寄存器和小 CPU，适合你的 FPGA 兴趣。",
        why: "项目代码 Apache-2.0，作者提供网页关卡与 TypeScript 电路工具；官方说明可导出 Verilog，另有 ULX3S FPGA 示例，但玩关卡不需要板卡。本次网页检索工具未能打开游戏入口，未实际试玩；账号、费用、手机操作和离线可用性未核实，先用电脑访问并以页面实际情况为准。",
        meta: ["15–25 分钟 · 数字逻辑关卡", "Apache-2.0 · FPGA 示例另需硬件", "游戏入口本次未能验证"],
        source: "https://github.com/simtenHQ/simten",
        sourceLabel: "官方源码 / Apache-2.0 ↗",
        playUrl: "https://play.simten.dev/",
        playLabel: "官方关卡入口（可用性待确认） ↗"
      },
      {
        category: "创意音乐 / 浏览器合成器",
        level: "趣味发现 · 非今日发布",
        title: "BeepBox：点格子做一段电子旋律",
        summary: "建议 5–15 分钟：在音轨格子里点几个音符，再加一条鼓点，马上就能拼出循环旋律。适合随手玩，也可以慢慢调音色。",
        why: "作者提供免费网页和官方下载的离线版，源码 MIT；桌面可以鼠标点选、空格播放或暂停，手机触控体验未实测。网页首次打开需要联网；曲谱编码在地址栏，想保留作品要复制链接或导出备份。未实际试玩，账号要求未独立验证。",
        meta: ["5–15 分钟 · 鼠标 / 键盘", "免费 · MIT · 官方提供离线版", "曲谱在 URL 中，记得备份"],
        source: "https://github.com/johnnesky/beepbox",
        sourceLabel: "官方源码 / MIT ↗",
        playUrl: "https://www.beepbox.co/",
        playLabel: "打开音乐小工具 ↗"
      },
      {
        category: "浏览器游戏 / 推箱子",
        level: "趣味发现 · 非今日发布",
        title: "Shove：自动生成推箱子关卡，还能看求解过程",
        summary: "建议 10–20 分钟：把箱子推进目标点；每次可以生成新地图，卡住时还能让搜索器一步步展示解法。",
        why: "作者说明关卡通过逆向生成以确保有解，支持电脑方向键 / WASD 及手机点按、滑动；MIT 源码、无账号、静态网页。官方试玩地址本次经网页检索返回 502，不能确认你的网络能否打开；离线能力和实际手感未验证，未安装或试玩。",
        meta: ["10–20 分钟 · 键盘 / 触屏", "MIT · 关卡自动生成", "试玩入口本次返回 502"],
        source: "https://github.com/ctkrug/shove",
        sourceLabel: "官方源码 / MIT ↗",
        playUrl: "https://apps.charliekrug.com/shove/",
        playLabel: "官方试玩入口（可用性待确认） ↗"
      },
      {
        category: "浏览器游戏 / 黑洞解谜",
        level: "趣味发现 · 非今日发布",
        title: "Black Hole Square：点一点，让方块自己发生变化",
        summary: "建议 5–10 分钟：尝试点击不同方块，观察黑洞与其他元素如何影响棋盘，逐关清理画面；左右滑动可跳关或重置。",
        why: "作者的 2021 年 js13k 作品，仓库 MIT；网页入口可访问但游戏操作未实测。基础玩法为网页体验，作者 README 说明另有 3 个奖励关卡需要通过 Web Monetization 支持解锁；账号、离线和具体设备兼容性未确认。浏览器数据可能被清除。",
        meta: ["5–10 分钟 · 点击 / 滑动", "MIT · 官方网页版", "3 个奖励关卡需付费支持 · 未试玩"],
        source: "https://github.com/Quinten/black-hole-square",
        sourceLabel: "官方源码 / MIT ↗",
        playUrl: "https://quinten.github.io/black-hole-square/",
        playLabel: "打开作者游戏页面 ↗"
      }
    ],
    deepDive: {
      title: "本地生图的显存与效果：从 FLUX.3 的参考图路径看取舍",
      text: "InvokeAI 本次在主干接入 FLUX.3 Image Klein 和 Klein Base。前者为蒸馏版本、默认 16 步且不使用 CFG；后者默认 50 步并使用 CFG。作者在 RTX 4090 / 1024² 测试中，Klein 文生图约 15 秒，一张参考图约 24 秒、三张约 31 秒；这些只对应所述设置，不能外推到其他电脑。参考图的 VAE 编码策略也会影响结果：作者发现分块编码会改变参考 token，因此在满足条件时采用非分块路径，但大图和部分设备仍会分块。GGUF Q4_K_M、BF16 与其他格式的比较还可能有明显差异；12GB 最低显存是项目估计而非实测保证。建议先确认权重许可，固定种子和分辨率，从单张参考图开始记录耗时、峰值显存与构图，再比较量化格式。本次没有实际运行模型。",
      source: "https://github.com/invoke-ai/InvokeAI/pull/9883"
    },
    noise: "判断而非事实：‘16 步’‘1 位量化’或‘机器人实时监测’听起来很吸引人，但步数不是完整生成时间，量化要同时检验质量和硬件支持，监测日志也不能证明机器人在实机中安全运行。"
  },
  
{
  date: "2026-10-30",
  label: "OCT 30",
  pulse: "今天的重点是把视觉与机器人模型真正接进可复现的工作流，同时修补仿真波形和本地量化推理的细节。研究截止北京时间 10 月 30 日 13:03：9 条技术信号，另附 3 项可选趣味发现。技术项目均有本地运行或构建路径，但部分需要专业 GPU 或机器人硬件，不能视作普通笔记本开箱即用。",
  metrics: [
    { value: "12", label: "今日条目" },
    { value: "9", label: "本地可部署" },
    { value: "2", label: "具身进展" },
    { value: "1", label: "FPGA / EDA" }
  ],
  items: [
    {
      category: "视频生成 / 上下文窗口",
      level: "OCT 30 MAIN · 北京时间",
      title: "ComfyUI 为 MiniMax-H3 增加音视频上下文窗口",
      summary: "08:08 合入 MiniMaxH3ContextWindows 节点：分窗口处理视频 latent，并按各自的时间维度映射音频及重叠区域。节点使用 17 帧分块边界；窗口长度和重叠分别默认 124、39 帧。",
      why: "适合尝试较长音视频工作流的用户。ComfyUI 为 GPL-3.0，需兼容的 MiniMax-H3 权重及其许可；GPU、显存和加载方式取决于完整工作流，作者没有给出通用硬件下限。本次是上下文采样能力，与 29 日的潜空间放大和 VAE 解码器是不同环节；窗口接缝、音画同步及峰值显存仍应按实际视频测试。主干提交，未在本机生成视频。",
      meta: ["主干更新 · MiniMax-H3", "窗口默认 124 帧 / 重叠 39 帧", "许可及显存按模型单独核对"],
      source: "https://github.com/Comfy-Org/ComfyUI/pull/17425"
    },
    {
      category: "视频生成 / LoRA 工作流",
      level: "OCT 30 MAIN · 北京时间",
      title: "Diffusers 接入 Pika H3 Flex：六步音视频生成采用模块化工作流",
      summary: "00:49 合入 Pika H3 Flex 的 Modular Diffusers 支持：在 MiniMax-H3 组件上加载对应任务的 LoRA，采用六步采样，可生成同步视频和音频；提供首尾帧与参考素材两类适配路径。",
      why: "适合已经部署 MiniMax-H3、想复用组件实验参考图或参考视频的开发者。模型卡写明本地开放权重支持 480p / 768p，4K 是托管 API 的扩展，不能等同于本地 4K。Diffusers Apache-2.0，Pika 权重采用 MiniMax-H3 Community License，需单独查看条款；适配器仍依赖基础组件，不代表低显存或快速出图。具体显存、画质、耗时未在本机实测。",
      meta: ["6 步 · 模块化 LoRA", "本地 480p / 768p；4K 为 API", "模型许可与显存另查"],
      source: "https://github.com/huggingface/diffusers/pull/15150",
      playUrl: "https://huggingface.co/Pika-Labs/Pika-H3-Flex",
      playLabel: "官方模型卡与许可 ↗"
    },
    {
      category: "扩散推理 / AMD 注意力加速",
      level: "OCT 29 MAIN · 非今日发布",
      title: "Diffusers 为 AMD RDNA4 增加 SageAttention 后端",
      summary: "10 月 29 日 17:40 合入 aiter_sage_hub，可对符合形状条件的 BF16 注意力调用 gfx1201 内核，其他不支持的输入回退到原生 SDPA。作者在 R9700、MiniMax-H3 指定测试中报告 Transformer 平均调用从 16.76 秒降到 12.10 秒。",
      why: "适合熟悉 ROCm、愿意自行比较画质的 AMD 部署者。测试使用 960×544、124 帧、9 步和分组卸载；1.39 倍只针对所述 Transformer 调用，不是完整流程的保证。内核仅推理且要求匹配的 GPU、BF16、head dimension 128、无 mask 和非因果；不支持的情况回退，Ring attention 未实现。Diffusers Apache-2.0，模型与外部内核许可分别核对；量化结果与原生输出有差异。",
      meta: ["29 日提交 · 非今日发布", "gfx1201 / ROCm · 条件不符回退", "指定测试 1.39× · 未本机复现"],
      source: "https://github.com/huggingface/diffusers/pull/15060"
    },
    {
      category: "具身智能 / 世界动作模型",
      level: "OCT 29 MAIN · 非今日发布",
      title: "Long-WAM 原生接入 LeRobot：视频和动作联合建模可在 LIBERO 复现",
      summary: "10 月 29 日 22:35 合入原生训练、微调与同步推理，支持先想象视频再去噪动作的 IDM，以及联合去噪视频和动作的 COD。作者提供两套 LIBERO checkpoint 和处理器配置；不是新公布的实体机器人成功率。",
      why: "适合做仿真策略研究。模型卡给出的 IDM/COD 权重均约 12B、BF16，需 LeRobot 的 longwam / libero 扩展和 UMT5 tokenizer；精确显存门槛未给出，作者性能对比用 GB200，不能据此保证消费级 GPU 可运行。模型卡标 Apache-2.0，代码内有需保留的 MIT 来源声明。作者的对照是 16 组匹配 LIBERO 案例、32 次仿真 episode 的小样本冒烟测试，不是完整基准或真机验证；传感器、真实硬件成本及实机部署结果本次未给出。",
      meta: ["LIBERO 仿真 · IDM / COD", "12B BF16 · 测速使用 GB200", "代码与权重开放 · 未证明实机效果"],
      source: "https://github.com/huggingface/lerobot/pull/5008",
      playUrl: "https://huggingface.co/Efficient-Large-Model/Long-WAM-LIBERO-IDM-LeRobot",
      playLabel: "官方 IDM 模型卡 ↗"
    },
    {
      category: "具身智能 / 硬件启动安全",
      level: "OCT 30 MAIN · 北京时间",
      title: "LeRobot 延后连接机器人，并在启动失败时释放资源",
      summary: "00:37 合入 rollout 启动顺序修复：先准备策略、处理器和推理引擎，再连接机器人与遥操作设备；启动失败时关闭已连接硬件并完成数据集清理。",
      why: "作者说明 YAM follower 曾因加载阶段阻塞控制后台而触发反馈看门狗；本次新增的是连接次序和失败清理，不能据此声称 YAM 已完成本次修改后的真机回归。适合自行部署或录制机器人任务的人，需匹配所选机器人、传感器和对应算力；作者报告通过 rollout 测试，未给出硬件价格或新成功率。与 29 日的动作空间评测修复不同。LeRobot 为 Apache-2.0。",
      meta: ["启动顺序 / 异常清理", "作者报告测试通过", "未报告新版本实体实验"],
      source: "https://github.com/huggingface/lerobot/pull/4866"
    },
    {
      category: "FPGA / HDL 波形仿真",
      level: "OCT 30 MAIN · 北京时间",
      title: "Verilator 修复未选入 dumpvars 的事件波形处理",
      summary: "10:38 合入修正：事件触发时也检查波形使能掩码，避免未被 dumpvars 选中的事件在仿真中途触发时造成异常。上游为 VCD、FST、SAIF 场景加入回归测试，作者报告波形测试通过。",
      why: "适合用 SystemVerilog 和 Verilator 排查 FPGA 逻辑的人。可在支持的 Linux/WSL 环境本地 CPU 构建，工具采用 LGPL-3.0 / Artistic-2.0；这是仿真正确性修复，不涉及特定 FPGA 器件、面积或时序。先固定上游版本，用自己的 dumpvars 范围与事件触发复测；本次没有在用户设计上运行。",
      meta: ["SystemVerilog · VCD / FST / SAIF", "波形选择掩码 · 上游回归", "无综合资源或板上频率数据"],
      source: "https://github.com/verilator/verilator/pull/8959"
    },
    {
      category: "本地 LLM 推理 / OpenCL 量化",
      level: "OCT 30 MAIN · 北京时间",
      title: "llama.cpp OpenCL 开始支持 Q2_0 量化",
      summary: "12:30 合入 Q2_0 的初步 OpenCL 支持，补充权重转换及矩阵乘法相关内核；PR 提到参考 Adreno 优化。与 29 日的 Q4_K 分块布局修复是两项不同变更。",
      why: "适合愿意自行构建和验证移动端或桌面 OpenCL 后端的人。llama.cpp MIT；仍需匹配设备驱动、构建选项和 Q2_0 模型，初步支持不意味着所有手机、模型都能跑。PR 未给出通用速度、显存和精度结论：先固定模型与提示对比 CPU 输出，再测峰值内存、速度及低比特质量损失。",
      meta: ["MIT · OpenCL / Q2_0", "初步支持 · 依赖设备和模型", "无跨设备性能保证"],
      source: "https://github.com/ggml-org/llama.cpp/pull/31340"
    },
    {
      category: "LLM 推理服务 / 结构化输出",
      level: "OCT 30 MAIN · 北京时间",
      title: "vLLM 修复流水线并行下的推测解码请求竞争",
      summary: "10:53 合入按请求保留 draft tokens 的改动，处理流水线并行、异步调度与结构化输出组合下不同微批次相互覆盖的问题；作者补充端到端重现和回归测试。",
      why: "适合维护多 GPU 推理服务、依赖 JSON 等受约束输出的开发者。作者列出的对比使用 H100 80GB、特定模型和并发条件，不能外推到单机所有请求；先核验输出格式和接受长度，再测吞吐与延迟。vLLM Apache-2.0；这属于近期主干修复，不表示旧版本已自动修好，也不保证 Agent 调用本身可靠。",
      meta: ["结构化输出 · speculative decode", "按请求保留草稿 token", "服务器 GPU · 以回归测试为准"],
      source: "https://github.com/vllm-project/vllm/pull/63219"
    },
    {
      category: "Python 工具链 / Windows 启动器",
      level: "OCT 30 MAIN · 北京时间",
      title: "uv 调整 Windows 虚拟环境启动器的句柄清理",
      summary: "06:04 合入 Windows trampoline 修复：不再根据来源不一定可靠的 lpReserved2 内容关闭句柄，以免误关解释器仍需使用的句柄；仍会关闭标准输入和输出的相应副本。",
      why: "适合在 Windows 上用 uv 管理 Python 环境的人。作者指出这更接近 CPython venv 启动器的行为，但依赖继承句柄关闭来传递信号的特殊程序仍可能有差异。uv 采用 Apache-2.0 或 MIT；需查看本机发行版本是否已包含该主干修复，原有项目先复测启动和退出行为，未在本机运行该回归。",
      meta: ["Windows · Python venv", "句柄生命周期修复", "主干提交 · 发行版需核对"],
      source: "https://github.com/astral-sh/uv/pull/22977"
    },
    {
      category: "浏览器游戏 / 下落方块",
      level: "趣味发现 · 非今日发布",
      title: "openblocks：轻量版落块，键盘和触屏都能玩",
      summary: "建议 5–15 分钟：旋转并移动下落方块，填满一整行就消除；没有暂存或影子落点，节奏比较纯粹。",
      why: "作者提供免费浏览器版，以及 Windows、macOS、Linux、Android 和 iOS 版本；电脑用方向键、手机可拖动或轻点。MIT 源码，网页首次打开需联网，离线与账号细节未实测；这里只验证官方入口，未实际试玩或安装。浏览器存储可能被清理。",
      meta: ["5–15 分钟 · 键盘 / 触屏", "网页与桌面 / 手机", "免费 · MIT · 未试玩"],
      source: "https://github.com/dannyheskett/openblocks",
      sourceLabel: "官方源码 / MIT ↗",
      playUrl: "https://danheskett.com/dist/openblocks/",
      playLabel: "浏览器游戏入口 ↗"
    },
    {
      category: "浏览器游戏 / 10×10 方块",
      level: "趣味发现 · 非今日发布",
      title: "10Block：拖着三块形状填满行列",
      summary: "建议 5–15 分钟：每轮从三个形状中拖一块放上 10×10 棋盘，填满行或列即可消除；棋盘没有空间时结束。",
      why: "MIT 开源项目，作者称免费、无账号，桌面和手机浏览器支持拖放；首次加载或安装 PWA 后可离线，分数和进度存于浏览器本地。官方试玩地址本次无法通过网页检索工具访问，未实际试玩，能否在你的网络打开尚未确认；清理站点数据可能丢存档。",
      meta: ["5–15 分钟 · 拖放 / 触屏", "MIT · 首次加载后可离线（作者说明）", "试玩入口本次无法验证"],
      source: "https://github.com/viliceq/10block",
      sourceLabel: "官方源码 / MIT ↗",
      playUrl: "https://10block.pages.dev/",
      playLabel: "官方游戏入口（可用性待确认） ↗"
    },
    {
      category: "手机游戏 / 限时三消",
      level: "趣味发现 · 非今日发布",
      title: "Gribli：连消、炸弹和倒计时",
      summary: "建议 5–10 分钟：交换表情符号凑三消，制造连锁和炸弹来争取更多时间。想放松的时候可以先不管排行榜。",
      why: "官方页面介绍为免费 iPhone / iPad 游戏；仓库 MIT，README 标明 iOS 17.6+，具体兼容性和所在地区以 App Store 为准。仓库有在线排行榜；账号、离线和存档细节未核实。仅核对官方项目及商店页面，没有安装或试玩。",
      meta: ["5–10 分钟 · iPhone / iPad 触屏", "官方免费 · MIT", "含排行榜 · 未安装试玩"],
      source: "https://github.com/cassardp/Gribli",
      sourceLabel: "官方源码 / MIT ↗",
      playUrl: "https://apps.apple.com/fr/app/gribli/id6759824235",
      playLabel: "App Store 官方页面 ↗"
    }
  ],
  deepDive: {
    title: "Long-WAM 的两条路径：先想象视频，还是一起生成动作？",
    text: "Long-WAM 把机器人动作预测与未来视频联系起来：IDM 先预测未来视频，再根据其信息去噪动作；COD 联合去噪视频与动作。LeRobot 新增原生同步训练和推理，以及附带配置、归一化统计的 LIBERO 权重，可按官方模型卡加载 checkpoint 并在每个 episode 重置状态。作者在 GB200 上报告特定条件的首个动作块延迟，也用 32 个配对仿真 episode 检查迁移，但样本很小，不能推导通用性能或真实机器人可用性。下一步先固定模型版本、相机顺序、预处理和随机种子，在 LIBERO 逐项复现；若考虑实机，还要单独评估控制频率、硬件、传感器、安全策略与成本。本次未运行模型。",
    source: "https://github.com/huggingface/lerobot/pull/5008"
  },
  noise: "判断而非事实：六步生成、低比特和机器人‘世界模型’都容易让人高估实际落地速度。六步之外还有模型加载与解码，低比特需要测画质和设备兼容，LIBERO 小样本通过也不能证明实体机器人安全可靠。"
},

{
    date: "2026-10-29",
    label: "OCT 29",
    pulse: "视频生成正在把解码和潜空间放大接入现有工作流；同时，手机端量化推理与机器人评测更需要先保证结果正确。研究截止北京时间 10 月 29 日 10:11：6 条技术信号，另附 3 项非今日发布的趣味发现。",
    metrics: [
      { value: "9", label: "今日条目" },
      { value: "5", label: "本地可部署" },
      { value: "1", label: "具身进展" },
      { value: "1", label: "FPGA / EDA" }
    ],
    items: [
      {
        category: "视频生成 / VAE 解码加速",
        level: "OCT 29 MAIN · 北京时间",
        title: "ComfyUI 接入 Sol-H3-VAE：视频解码更快，也有显存取舍",
        summary: "主干 07:46 合入蒸馏后的 MiniMax H3 视频解码器：24 层、窗口注意力，整段解码而非分块。提交者在 RTX 5090、1344×768×124 帧条件下报告 FP16 解码 3.28 秒，原 H3 解码器为 10.7 秒；这只是特定配置的解码时间，不是端到端生成速度。",
        why: "适合已有 H3 工作流并愿意比较画质和显存的用户。作者同一测试中 FP16 峰值分别为 5.9 与 5.5 GiB；不同精度和片长会改变结果，不能作为完整模型显存门槛。此解码器不能分块，显存随片长增加；它经蒸馏，细节与原版并不完全相同。ComfyUI 代码 GPL-3.0，模型卡注明权重受 MiniMax-H3 许可约束；需检查现有环境、模型文件和许可。与昨日 DiffSynth FP4 后端是不同组件。",
        meta: ["主干提交 · 非完整模型", "RTX 5090 单案例 · 显存随片长增加", "模型许可另查 · 未本机实测"],
        source: "https://github.com/Comfy-Org/ComfyUI/pull/17411",
        playUrl: "https://huggingface.co/Efficient-Large-Model/Sol-H3-VAE",
        playLabel: "模型卡与许可 ↗"
      },
      {
        category: "视频超分 / 潜空间放大",
        level: "OCT 29 MAIN · 北京时间",
        title: "MiniMax H3 视频潜空间放大节点进入 ComfyUI",
        summary: "04:05 合入新的 3D 卷积 latent upscaler 支持：可加载对应权重并将视频 latent 调整到目标尺寸。作者说明按 16 帧片段处理并使用全片归一化统计，旨在与单次处理保持一致。",
        why: "适合研究 H3 视频工作流中的放大步骤；它处理的是模型潜变量，不能当作任意现成视频的通用修复器。需要兼容的 H3 latent、对应权重和近期 ComfyUI 主干；代码 GPL-3.0，权重授权、具体 GPU 显存与画质须另行核实。建议固定输入比较输出帧一致性、细节和峰值显存，项目作者的说明不等于我们已复现。",
        meta: ["3D 卷积 · 视频 latent", "需 H3 兼容模型与权重", "主干支持 · 未测显存或画质"],
        source: "https://github.com/Comfy-Org/ComfyUI/pull/17412"
      },
      {
        category: "本地 LLM 推理 / Adreno OpenCL",
        level: "OCT 29 MAIN · 北京时间",
        title: "llama.cpp 修复 Adreno 上 Q4_K 分块布局的计算不一致",
        summary: "05:55 合入 Adreno 的 Q4_K 分块 GEMM：此前某些路径使用分块 GEMV 却由不匹配布局的 GEMM 读取，可能影响多 token 预测与困惑度计算。本次补齐相应矩阵乘法路径。",
        why: "适合在支持 OpenCL 的 Qualcomm Adreno 设备上实验本地模型的开发者。该分块路径依赖设备的整数点积能力及相关开关；具体设备、驱动、构建和量化模型均影响支持情况。llama.cpp MIT；并无跨设备加速数字或最低内存承诺。先用固定模型和输入比较 CPU 与 GPU 输出，再测速度；这是昨天实时语音支持之外的新提交。",
        meta: ["MIT · OpenCL / Adreno", "Q4_K 布局正确性 · 依赖整数点积", "主干提交 · 未实测手机"],
        source: "https://github.com/ggml-org/llama.cpp/pull/30412"
      },
      {
        category: "FPGA / SystemVerilog 综合",
        level: "OCT 29 MAIN · 北京时间",
        title: "Yosys 修正一元运算与位宽转换的优先级",
        summary: "02:45 合入针对 SystemVerilog 位宽 cast 与一元运算符优先级的修正；新增参考 Icarus Verilog 的断言及 SAT 检查，并对零或负数静态位宽报错。它处理表达式解释正确性，不是针对某个 FPGA 芯片的性能更新。",
        why: "适合在 RTL 中组合位宽转换、负号和位运算的工程师。Yosys ISC，Linux/WSL 本地可构建；VHDL 设计需要另行核对前端。本次与昨日 UltraScale+ LUTRAM 映射修复不同。上游测试说明其覆盖的例子，没有提供上板、时序或资源结果；建议在目标版本上回归实际表达式并与参考仿真器对照。",
        meta: ["ISC · read_verilog -sv", "参考值 + SAT 断言", "无板级时序或资源结论"],
        source: "https://github.com/YosysHQ/yosys/pull/6417"
      },
      {
        category: "具身智能 / 策略评测",
        level: "OCT 29 MAIN · 北京时间",
        title: "LeRobot 评测时保留 checkpoint 的动作空间",
        summary: "01:51 合入修正：评测已训练策略时保留 checkpoint 的 output_features，避免被环境动作维度覆盖；训练仍按数据集定义动作。作者以 LIBERO 的 10 维策略输出经后处理变为 7 维环境命令为例解释风险。",
        why: "适合复现机器人策略的研究者。作者报告测试集 133 通过、11 跳过，但相关回归也使用 stub；此项是评测工具修复，并非新增实体机器人验证或成功率。LeRobot Apache-2.0；模型权重、数据集、仿真器与 GPU 依选定策略单独配置，传感器与实机平台并非该修复的测试对象。与前期数据统计修复属于不同进展。",
        meta: ["Apache-2.0 · 评测动作维度", "LIBERO 示例 · 策略与环境空间不同", "测试含 stub · 无新增实体实验"],
        source: "https://github.com/huggingface/lerobot/pull/5077"
      },
      {
        category: "AI 编程 / 图像生成",
        level: "OCT 28 RELEASE · 非今日发布",
        title: "GitHub Copilot 在编码对话中加入图像生成与编辑",
        summary: "GitHub 10 月 28 日公告：Copilot 可调用图像生成工具，在对话内预览并保存到项目，可在 VS Code、Copilot app 或 CLI 发起。",
        why: "适合在做界面或文档时顺手生成素材的开发者。官方称当前为指定付费计划的公开预览，图像 token 单独计费并计入 AI credits；组织管理员可禁用。它是在线服务，不是本地开源图像模型；费用、可用地区与组织策略需在使用前确认。官方未给出可迁移到本机运行的权重或离线方案。",
        meta: ["官方 28 日公告 · 非今日发布", "公开预览 · 指定付费计划", "在线生成 · 图像 token 单独计费"],
        source: "https://github.blog/changelog/2026-10-28-generate-and-edit-images-directly-in-copilot/"
      },
      {
        category: "浏览器游戏 / 数学解谜",
        level: "趣味发现 · 非今日发布",
        title: "Everest：靠试错发现规则的数学谜题",
        summary: "建议玩 10–20 分钟：从简单算术入手，观察每个谜题的反馈，自己摸索通关规则。官方介绍说不需要高等数学基础。",
        why: "官方提供免费网页与 Android 版本；网页布局针对手机或小窗口，手机触控体验以实际设备为准。源码 GPL-3.0，官方网页标注 8 MB；首次加载需联网，离线、账号及存档机制未确认。未实际试玩，浏览器数据可能被清除。",
        meta: ["10–20 分钟 · 数学探索", "手机网页 / Android", "免费 · GPL-3.0 · 未试玩"],
        source: "https://github.com/mwageringel/everest",
        sourceLabel: "源码 / GPL-3.0 ↗",
        playUrl: "https://mwageringel.github.io/everest/",
        playLabel: "官方游戏入口 ↗"
      },
      {
        category: "互动可视化 / 深海探索",
        level: "趣味发现 · 非今日发布",
        title: "The Deep Sea：一路向下看看深海有什么",
        summary: "建议 5–10 分钟：通过滚动持续下潜，观察不同深度出现的海洋生物。它更像互动图鉴，不需要追求输赢。",
        why: "作者 Neal Agarwal 的网页可直接浏览；电脑鼠标滚轮可用，手机触控、无障碍与交互细节未实测。页面可访问但没有实际试玩；是否需账号、离线和源码授权未确认，不把网页可见等同开源。先联网打开；清理浏览器数据可能影响保存的状态。",
        meta: ["5–10 分钟 · 浏览器滚动", "官方页面可达 · 未试玩", "源码 / 离线 / 费用未确认"],
        source: "https://neal.fun/deep-sea/",
        sourceLabel: "作者官方页面 ↗",
        playUrl: "https://neal.fun/deep-sea/",
        playLabel: "打开深海探索 ↗"
      },
      {
        category: "互动可视化 / 太空探索",
        level: "趣味发现 · 非今日发布",
        title: "Space Elevator：乘电梯从地面一直升向太空",
        summary: "建议 5–10 分钟：沿高度向上探索，途经云层、飞行器等不同高度的事物，看看能到多高。",
        why: "Neal.fun 官方互动网页可访问；电脑和手机的具体输入、费用、账号和离线支持未实测。源码与许可未确认，不能视作开源；需要联网打开，也未实际操作或验证存档。",
        meta: ["5–10 分钟 · 互动高度图", "官方网页 · 未试玩", "源码 / 离线 / 费用未确认"],
        source: "https://neal.fun/space-elevator/",
        sourceLabel: "作者官方页面 ↗",
        playUrl: "https://neal.fun/space-elevator/",
        playLabel: "打开太空电梯 ↗"
      }
    ],
    deepDive: {
      title: "视频 VAE 解码：速度与显存为什么可能同时上升？",
      text: "扩散视频模型先产生压缩的 latent，再由 VAE 解码器还原像素帧。Sol-H3 将原解码器蒸馏成 24 层模型，采用窗口注意力并一次解码整段；ComfyUI 贡献者在 RTX 5090 的单例中测到解码时间下降，但 FP16 峰值由 5.5 增至 5.9 GiB。时间、帧数、量化格式和峰值均只对应该测试；整段处理无法分块，长视频内存压力可能继续增长。它是近似重建而非无损替代，建议用固定 latent 对照原解码器，记录耗时、峰值显存与细纹理差异，先检查权重许可，再选择是否接入工作流。",
      source: "https://github.com/Comfy-Org/ComfyUI/pull/17411"
    },
    noise: "判断而非事实：看到视频解码速度提高，就认为整个视频生成流程能等比例加速，容易高估实际收益；扩散采样、模型加载、显存和长片段限制都可能成为瓶颈。机器人评测修复也不能直接推断实机成功率提升。"
  },
  {
    date: "2026-10-28",
    label: "OCT 28",
    pulse: "今天值得留意的是把能力真正接进工具链：扩散推理尝试新量化后端，本地语音加入实时会话，FPGA 存储映射和仿真接口都有具体修复，机器人跌倒保护也开始正视误触发。研究截止北京时间 10 月 28 日 12:07：6 条技术信号约 5 分钟，另附 4 项可选趣味发现，共 10 项。6 项技术工具/系统可本地部署或使用，包含高端服务器 GPU 和专用机器人，不代表普通电脑都可运行；具身 1 项包含作者实机观察和日志回放，须区分两者。DeepGEMM 与 Microduck 的改动发生在 27 日，明确标为非今日发布。",
    metrics: [
      { value: "10", label: "今日条目" },
      { value: "6", label: "本地可部署" },
      { value: "1", label: "具身进展" },
      { value: "2", label: "FPGA / EDA" }
    ],
    items: [
      {
        category: "扩散推理 / 量化加速",
        level: "OCT 27 MAIN · 非今日发布",
        title: "DiffSynth 接入 DeepGEMM：扩散模型线性层增加 FP8 / FP4 路径",
        summary: "昨日 17:48 合入 e5a44c4：新增 FP8 W8A8、FP4 W4A4 和 FP4 W4A8 后端，权重按块量化、激活逐 token 动态量化，再调用 DeepGEMM 矩阵乘法。它是现有扩散模型的推理后端更新，不是新权重或新的超分模型。",
        why: "适合有高端 NVIDIA 算力、愿意比较画质与吞吐的部署者。DiffSynth 代码 Apache-2.0，模型和依赖许可另查；FP8 路径要求 SM90/SM100，FP4 要求 SM100，CUDA 12.9+ 和 C++20 编译器，DeepGEMM 须单独从源码构建，普通消费显卡不能据此假设受支持。首轮按形状编译并缓存内核，部分非 128 倍数维度保留原精度。未给通用显存下限或本机跑分；固定模型/seed 比较输出、峰值显存和冷/热启动耗时，再决定量化级别。",
        meta: ["Apache-2.0 · 27 日主干", "FP8：SM90/SM100；FP4：SM100", "CUDA 12.9+ · 首轮编译 · 未测画质/速度"],
        source: "https://github.com/modelscope/DiffSynth-Studio/commit/e5a44c42776978457b61d51d595a1f6746c3d87a"
      },
      {
        category: "本地语音 / 实时推理",
        level: "OCT 28 MAIN · 新模型与接口",
        title: "llama.cpp 增加实时语音会话，LFM3-Audio 提供本地 GGUF",
        summary: "08:26 合入 8ca4060：/v1/realtime 可用 WebSocket 接收分块音频，支持对话与转写会话，输出文字、语音或交错结果。今天新增的 LFM3-Audio-2B GGUF 可作为示例；它与 27 日的 OpenCL 缓存恢复、21 日单纯实时转写是不同进展。",
        why: "适合做本地语音助手原型。llama.cpp MIT；LFM3 权重使用 LFM Open License v1.0，需阅读其条款，不能直接等同 MIT。官方 Q4_K_M 约 1.10GB，匹配 F16 mmproj 约 0.57GB，这是文件大小，不含运行内存、上下文和系统开销；CPU/GPU 表现取决于设备。接口要求模型采样率的单声道 PCM16；模型卡列输入 16kHz、输出 24kHz。按主干文档先用短 WAV 验证转写、取消和多轮上下文；未实测时延、准确率或完整 API 兼容性。",
        meta: ["MIT 运行时 · 模型许可另核", "2B GGUF Q4_K_M + 匹配 mmproj", "PCM16 · 实时会话 ≠ 已验证低延迟"],
        source: "https://github.com/ggml-org/llama.cpp/commit/8ca4060b7e30e76baaa5670ee1ec1b760b7f8552",
        playUrl: "https://huggingface.co/LiquidAI/LFM3-Audio-2B",
        playLabel: "官方模型卡 / 音频格式与许可 ↗"
      },
      {
        category: "FPGA / 综合工具链",
        level: "OCT 28 MAIN · Xilinx LUTRAM",
        title: "Yosys 修复 UltraScale+ 的 512×1 LUTRAM 地址位数",
        summary: "07:45 合入 72b0054：Xilinx xcup LUTRAM 规则中 RAM512X1S 的 ABITS 从 16 改为 9，使 512 深度的单比特配置匹配正确。新增测试用 512×3 单写单读存储，检查映射为 3 个 RAM512X1S，并对比优化前后电路，另做 3 个时钟步的 SAT 检查。",
        why: "适合用 UltraScale+ 分布式存储的 RTL 工程。Yosys ISC，CPU 可在 Linux/WSL 构建和复现；仓库案例输入为 Verilog，VHDL 设计还需匹配可用前端并自行核验。测试的 3 个 RAM 是该配置下的断言，不是所有读写端口或器件的通用资源结果；没有实际板上频率、功耗或时序数据。建议固定提交跑 tests/arch/xilinx/lutram.ys，再与自己的器件、综合选项和厂商报告对照。",
        meta: ["ISC · synth_xilinx -family xcup", "512×3 测试：3 × RAM512X1S", "有等价/SAT 测试 · 无板上 PPA"],
        source: "https://github.com/YosysHQ/yosys/commit/72b0054f015d2d234207f3e224f2cff2ca431af8"
      },
      {
        category: "FPGA / HDL 仿真",
        level: "OCT 28 MAIN · DPI 接口",
        title: "Verilator 的 DPI open array 支持动态数组和队列",
        summary: "10:22 合入 b8549b9：SystemVerilog 动态数组或队列可作为 DPI open array 传给 C/C++，新增尺寸查询、元素访问和 inout 数据交互测试。相较 25 日固定 unpacked array 的生成代码缩减，这是新的数组类型覆盖，适合长度变化的数据包和参考模型联调。",
        why: "LGPL-3.0 / Artistic-2.0 双许可；CPU 本地构建，Linux/WSL 可用，不依赖 FPGA 硬件。边界要看清：新增不支持测试明确指出动态维度不能放在第一维以外，动态数组/队列不能传给 output open array，结构体 open array 和流拼接实参也有未支持情况。先从测试中的 byte/int input、inout 及空数组开始，对照目标版本和 C 端 svOpenArrayHandle；尚未进入已安装版本的用户需等发行或自行构建。本次未运行上游测试。",
        meta: ["SystemVerilog DPI-C · 动态数组/队列", "含 input / inout 测试与明确不支持项", "非所有嵌套/结构体/输出形式均支持"],
        source: "https://github.com/verilator/verilator/commit/b8549b97f0766714f9b00c61f662233e960a1330"
      },
      {
        category: "具身智能 / 双足安全控制",
        level: "OCT 27 MAIN · 非今日发布",
        title: "Microduck：站稳之后才重新启用跌倒预测",
        summary: "昨日 17:17 合入 024e125：跌倒预测器需先在站立倾斜范围内连续约 200ms 才重新布防，触发或重置后再次解除。作者在实体鸭起身时观察到反复进入软塌保护；对既有记录回放时，新逻辑保留 1 次行走跌倒、去掉 4 次起身误触发。这里的数字是小样本日志回放，不是新固件在实体机器人的成功率。",
        why: "平台为 15 电机双足，RK3566、1GB RAM、前置相机、8×8 ToF 和 2 个 IMU；本改动使用惯导姿态/角速度。控制代码及 MuJoCo/PPO 训练仓库 Apache-2.0，官网称预置动作可获取并再训练；此次没有发布新的权重或数据集，回放原始记录是否公开未核实。官方预售标价 399 美元未含税运，地区和交付以官网为准。可先读单元测试与仿真，硬件测试需有保护和人工监督；200ms 重布防也意味着未站稳时不再触发该预测器，不能当防摔保证。",
        meta: ["Apache-2.0 · RK3566 / 1GB / IMU", "实体观察 + 旧记录回放，非新实机成功率", "预售 $399 起未含税运 · 仿真可先研究"],
        source: "https://github.com/pollen-robotics/microduck/commit/024e12510120030dcddec04dbf97774d50258932",
        playUrl: "https://store.pollen-robotics.com/products/microduck",
        playLabel: "官方硬件 / 价格与传感器 ↗"
      },
      {
        category: "自托管相册 / 图像编码",
        level: "OCT 28 MAIN · 非正式发行",
        title: "Immich 增加 JPEG XL 预览和缩略图输出选项",
        summary: "01:59 合入 9560989：相册的图像设置加入 JPEG XL（JXL）输出，并更新机器学习解码依赖。代码明确将配置为 JXL 的视频缩略图回退为 WebP；这是服务端派生图格式选择，不是对所有视频生成 JXL，也不是无条件转换原始照片。",
        why: "适合自己管理家庭相册的用户。Immich AGPL-3.0；常见 Docker 部署需匹配版本的服务端、数据库和机器学习组件，CPU 即可使用基础服务，规模决定存储/RAM。官方提示并非所有浏览器和应用都能显示 JXL；先备份原图与数据库，用小批照片检查手机、浏览器、分享和恢复，再决定是否重生成派生图。该主干改动不代表当前稳定版已有，未测试压缩比、客户端兼容或离线行为。",
        meta: ["AGPL-3.0 · 自托管服务", "JXL 派生图 · 视频缩略图回退 WebP", "先测客户端兼容 · 非原图自动改写"],
        source: "https://github.com/immich-app/immich/commit/9560989cb97fb93cd6ab74f7811acce133a9b768"
      },
      {
        category: "浏览器游戏 / 开源项目寻宝",
        level: "趣味发现 · 非今日发布",
        title: "Repo Safari：跳进一个个分类房间，收集 GitHub 项目贴纸",
        summary: "像横版小游戏一样沿路线走、跳进房间，再把感兴趣的仓库贴纸放进相册。作者建议一次约 3 分钟，想多逛可以花 5–10 分钟；不同日期会换路线。这是 10 月较早发布的趣味发现，不是今天新上线。",
        why: "作者官方网页可达，基础游览免费且无需账号；桌面方向键、空格和 E，网页也提供手机按钮，触控本次未测试。MIT 源码；每日项目数据依赖联网，离线未核验，浏览器数据清理可能影响收藏。可选 Idea Board 的发布和点赞需要 GitHub 登录，本次不授权；房间排序使用 stars，只当线索，感兴趣再回到原仓库看许可与实际功能。未实际游玩。",
        meta: ["建议 3–10 分钟 · 键盘 / 手机按钮", "MIT · 基础游览无需账号", "创意板发布/点赞需 GitHub 登录"],
        source: "https://github.com/w20labs/repo-safari",
        sourceLabel: "源码 / MIT 与玩法 ↗",
        playUrl: "https://w20labs.github.io/repo-safari/",
        playLabel: "打开作者浏览器版 ↗"
      },
      {
        category: "浏览器游戏 / 新闻循环",
        level: "趣味发现 · 非今日发布",
        title: "We Become What We Behold：用相机拍下小人，看看新闻会怎样改变他们",
        summary: "移动取景框、点击拍下广场上的人物互动，屏幕会反复播放你选中的画面；接下来观察小圆人与小方人的反应。约 5 分钟就能走完，是一则带黑色幽默的互动短篇，后段涉及冲突和暴力画面。",
        why: "作者 itch.io 官方 HTML5 页面可达，免费浏览器入口，桌面鼠标优先，手机触屏与离线未验证。作者自己的代码和美术以 CC0 贡献公有领域；依赖和部分音效另有 MIT、CC BY 等授权，复用须看仓库鸣谢。页面无明显强制账号门槛，未实际开局；这是一种简化的讽刺表达，不是对现实社会的预测。短篇无需依赖长期存档。",
        meta: ["建议约 5 分钟 · 鼠标拍照", "作者作品 CC0 · 第三方素材另核", "黑色幽默/暴力内容 · 未试玩"],
        source: "https://github.com/ncase/wbwwb",
        sourceLabel: "源码 / CC0 与素材鸣谢 ↗",
        playUrl: "https://ncase.itch.io/wbwwb",
        playLabel: "打开作者浏览器版 ↗"
      },
      {
        category: "创意网站 / 声音互动",
        level: "趣味发现 · 非今日发布",
        title: "Blob Opera：拖一拖四团果冻，让它们现场合唱",
        summary: "上下拖动改变音高，前后拖动换元音，其他角色会跟着配和声；不懂乐理也能即兴做一小段奇怪的歌剧。建议 3–5 分钟戴耳机乱玩。它是 David Li 与 Google Arts & Culture 的经典互动实验，不是今天的新模型。",
        why: "官方网页可达，网页体验入口未见付费提示；建议桌面鼠标和声音设备，触屏、完整离线与实际账号要求未核验。官方说明声音来自根据四位歌手录音训练的模型，不是简单播放原录音；较旧设备的网页音频可能不流畅。未确认整站源码或授权，不能称开源。页面介绍与体验入口可打开，但本次未启动互动或录制作品；需要保留作品时先检查网页提供的保存方式。",
        meta: ["建议 3–5 分钟 · 鼠标 / 声音", "免费网页入口 · 源码许可未确认", "交互、录制与离线未实际验证"],
        source: "https://artsandculture.google.com/experiment/blob-opera/AAHWrq360NcGbw",
        sourceLabel: "作者与 Google 官方介绍 ↗",
        playUrl: "https://artsandculture.google.com/experiment/blob-opera/AAHWrq360NcGbw",
        playLabel: "打开 Blob Opera ↗"
      },
      {
        category: "浏览器游戏 / 岛屿运动冒险",
        level: "趣味发现 · 非今日发布",
        title: "Doodle Champion Island：操纵小猫逛岛，顺手挑战七种运动",
        summary: "跟着猫咪 Lucky 在岛上找对手：乒乓、滑板、射箭、攀岩等七类小游戏分散在不同区域，途中还有支线。先挑一项运动玩 10–20 分钟，不必一口气收齐卷轴；这是 Google 与 STUDIO 4°C 的 2021 年经典作品。",
        why: "Google Doodle 官方介绍页面可达，游戏嵌在网页中；桌面键盘优先，嵌入游戏可用性、手机触控、账号要求、费用、离线和排行榜当前状态未实测。网页作品源码/复用许可未确认；依赖 Google 服务，所在网络能否加载游戏以实际情况为准。未实际开始游戏；浏览器本地数据可能被清除，长期进度先核对保存方式。",
        meta: ["建议 10–20 分钟 · 桌面键盘", "免费官方网页入口 · 许可未确认", "嵌入游戏可用性/存档未实测"],
        source: "https://doodles.google/doodle/doodle-champion-island-games-begin/",
        sourceLabel: "Google 官方作品介绍 ↗",
        playUrl: "https://doodles.google/doodle/doodle-champion-island-games-begin/",
        playLabel: "打开官方游戏页面 ↗"
      }
    ],
    deepDive: {
      title: "512×3 存储为何映射成三个 RAM512X1S？",
      text: "9 位地址能表示 512 个位置；每个位置有 3 位数据。测试所用的 RAM512X1S 是 512 深度、每个地址 1 位的分布式存储，因此在该单写单读例子中，3 个这样的单元并排提供 3 位宽。Yosys 原规则误写 ABITS=16，本次改为 9，并新增 xcup 的映射与等价验证；测试在映射后断言 3 个 RAM512X1S，使用厂商仿真单元模型和 SAT 做有限步检查。它说明这一类 RTL 在测试条件下的映射得到修复，不证明任意多端口、初始化或板级时序都成立。建议先跑仓库 lutram.ys，再用自己的深度、位宽、读写时钟和目标器件复现，记录 LUTRAM/寄存器数量与时序；VHDL 用户还需先核实前端支持。固定前后版本比较综合网表和仿真结果。本次只核对提交及测试，没有综合或上板。",
      source: "https://github.com/YosysHQ/yosys/commit/72b0054f015d2d234207f3e224f2cff2ca431af8"
    },
    noise: "判断而非事实：‘FP4’‘实时语音’和‘实体机器人验证’都容易被当作开箱即用的性能结论。今天的 FP4 路径限定 SM100、还要检查画质；实时语音接口并未给出你的设备上的时延；Microduck 的新逻辑主要有作者实机故障观察及小样本旧日志回放。先核对适用硬件、版本和测试方法，再决定是否投入时间或购买，信息比宣传标签更有用。"
  },
  {
    date: "2026-10-27",
    label: "OCT 27",
    pulse: "今天的信号在正确性：透明图超分要保住 alpha，恢复本地推理会话要真正写回缓存，机器人训练前的统计也不能悄悄失真。研究截止北京时间 10 月 27 日 09:56：5 条技术内容约 5 分钟读完，另附 3 项未推荐过的经典趣味发现，共 8 项。6 项按本期推荐路径计入本地部署（5 项技术工具与 Opus Magnum）；具身 2 项均是数据/仿真工具链更新，没有新增实体机器人成绩。bg2x 为 24 日、仍在近 72 小时内的实质更新，明确标为非今日发布；其余技术项均为 27 日北京时间主干提交。保留历史，不用版本号变更或普通依赖更新凑新模型。",
    metrics: [
      { value: "8", label: "今日条目" },
      { value: "6", label: "本地可部署" },
      { value: "2", label: "具身进展" },
      { value: "1", label: "FPGA / EDA" }
    ],
    items: [
      {
        category: "超分辨率 / 浏览器推理",
        level: "OCT 24 RELEASE · 非今日发布",
        title: "bg2x 0.2.3：透明 PNG 放大后，别再长出黑底",
        summary: "24 日 13:06 发布，距本次截止约 69 小时。这个本机浏览器超分工具的实质更新，是保留 alpha、在推理前向透明区域延展邻近颜色，再把缩放后的透明度写回拼块结果；历史缩略图也改用支持透明的 WebP。它集成已有 Real-ESRGAN、Swin2SR、Real-CUGAN，不是新训练的超分模型。",
        why: "适合放大贴纸、抠图和插画。应用 MIT，模型权重许可分别核对；ONNX Runtime Web 走 WebGPU，缺少支持时回退 WASM，另有 Windows/macOS/Linux 安装包。模型按需下载后存 IndexedDB，官方声明图片不上传；首次下载仍需联网，未做流量审计或验证完整离线。4× 长宽意味着 16× 像素，模型文件大小不等于运行内存，本次无统一最低 RAM/显存。先用小透明 PNG 检查黑白背景下的边缘，导出 PNG/WebP；JPG 不保透明。官网可达，未上传图片或实测。",
        meta: ["MIT 应用 · WebGPU / WASM / Electron", "alpha 修复 · 旧模型的新部署工具", "模型缓存不等于永久离线 · 未实测"],
        source: "https://github.com/isixe/bg2x/releases/tag/v0.2.3",
        sourceLabel: "正式版 / 透明图修复与下载 ↗",
        playUrl: "https://bg2x.itea.dev/",
        playLabel: "打开官方本机超分工具 ↗"
      },
      {
        category: "本地 LLM 推理",
        level: "OCT 27 MAIN · 正确性修复",
        title: "llama.cpp OpenCL：恢复会话时，KV 缓存不能被跳过",
        summary: "02:39 合入 63b4b30，修复 OpenCL set_tensor 对缓存视图的写入：Q4_0/Q8_0 的 AoS 视图不再直接返回，普通写入和相关转换路径也补上 view_offs。相较 25 日 Hexagon 分核、26 日 ExLlamaV3 的优化，这是不同后端的状态恢复正确性问题，不是新增模型或加速倍数。",
        why: "适合在兼容 OpenCL 设备上保存/恢复推理状态的人，包括部分端侧部署。MIT 运行时，模型许可另查；需匹配 OpenCL 驱动、构建和支持的量化布局，不等于所有手机都可用。显存/RAM 随模型、上下文与 KV 类型变化；此次没有统一最低值。固定模型、seed 和上下文，比较连续生成与保存→重载后的续写/logits，覆盖相关 KV 类型。恢复成功返回或文件存在，都不能证明缓存数据正确；主干修复未确认进入你的发行包，本次未做设备测试。",
        meta: ["MIT · OpenCL 特定路径", "Q4_0 / Q8_0 AoS 视图 · 修正偏移", "会话恢复回归 · 非吞吐量宣传"],
        source: "https://github.com/ggml-org/llama.cpp/commit/63b4b303bd87456adc2f09d56c7e1f74e9e26673"
      },
      {
        category: "FPGA / 约束随机验证",
        level: "OCT 27 MAIN · 非正式发行",
        title: "Verilator 可选随机采样方式：求到解，也要看采得够不够散",
        summary: "06:25 合入 be33a0f，新增 +verilator+rand+sampler+default|solver。default 保留 Verilator 自身的分布采样；solver 直接使用求解器按 seed 给出的解，跳过内部额外采样。区别于昨日流拼接位宽修复，这是约束随机验证的可控选项，而不是综合工具更新。",
        why: "LGPL-3.0 / Artistic-2.0 双许可；CPU、匹配的 SMT 求解器及主干构建即可，Linux/WSL 方便，无 GPU。采样方式与 VERILATOR_SOLVER 选择哪个求解器是两回事；也可用 VERILATOR_RAND_SAMPLER 或构建默认值配置。若求解器不按 :random-seed 随机化，solver 模式可能每次给同一解。建议在固定约束下对比耗时、不同解数量与覆盖率，保存求解器版本、seed 和采样模式；未测提速、未上板，无新器件或 PPA 数据。",
        meta: ["default / solver · 约束随机验证", "采样方式 ≠ 求解器选择", "检查多样性/覆盖率 · 无实测倍数"],
        source: "https://github.com/verilator/verilator/commit/be33a0f6c098769a017f7d69738927739b02dd6a"
      },
      {
        category: "机器人数据 / 归一化统计",
        level: "OCT 27 MAIN · 数值修复",
        title: "LeRobot 用 float64 累积统计，避免标准差变成零",
        summary: "07:18 合入 dd5313e：运行统计在计算平方与均值前，把批数据转为 float64。原先 float32 的 E[x²]−E[x]² 在波动远小于均值时可能严重相消，例如接近 1 的 relative rot6d 分量，得到偏差甚至零标准差。和昨日 PEFT 检查点识别不同，这次影响训练前的数据归一化。",
        why: "适合采集、转换或重算 LeRobot 数据集的人。Apache-2.0，NumPy 统计在 CPU 本地完成，无新增 GPU 门槛；统计阶段用双精度，不代表整套模型改为 float64 训练。已有缓存统计不会因更新代码自动修正，先备份，再对原数据重算、检查近常量维度，并保持检查点与训练时统计配套。它不恢复采集时已丢失的精度。此次没有新增机器人平台、传感器、权重、数据集或实机成绩，也没有新硬件成本；本次未重训或实机验证。",
        meta: ["Apache-2.0 · CPU / NumPy", "均值附近小波动 · 避免相消", "旧统计需核对 · 非新策略/实体结果"],
        source: "https://github.com/huggingface/lerobot/commit/dd5313e305ff7aaa5b6c7b4769d1b26650ce250b"
      },
      {
        category: "机器人仿真 / 遥操作采集",
        level: "OCT 27 MAIN · 仿真工具更新",
        title: "Isaac Lab 遥操作与录制脚本，可以按任务决定是否启动 Kit",
        summary: "06:39 合入 a8ae4d4，键盘、手柄和 SpaceMouse 经 Isaac Capture 读取可视化窗口后，teleop_se3_agent.py / record_demos.py 不再强制 Kit，Newton 物理可搭配 newton_rtx 等路径。与 23 日 LeRobot 模型集成不同，是仿真遥操作和示范录制的启动依赖整理。",
        why: "Isaac Lab 代码 BSD-3-Clause，依赖、资产许可另查；已有 Linux/CUDA/匹配 Newton、Warp 与渲染环境适合尝试，未给出新的最低显存或内存降幅。XR、PhysX、Isaac RTX 相机或 Kit 可视化仍会启动 Kit。作者核对了仿真 Franka Reach 等路径，没有实体机器人或头显实测；无需购买 Franka 来做该仿真。Newton GL + Newton 物理的录制重置仍有已知问题，按提交说明用 --no-reset_sim_buffer_each_episode 绕过。没有新权重/数据发布，本次未运行仿真。",
        meta: ["BSD-3-Clause 代码 · 仿真采集", "按任务启动 Kit · GPU 条件仍需匹配", "有已知重置边界 · 非实体机器人验证"],
        source: "https://github.com/isaac-sim/IsaacLab/commit/a8ae4d450239ac5b035b3c1108d6f877e59151eb"
      },
      {
        category: "互动可视化 / 自组织同步",
        level: "趣味发现 · 非今日发布",
        title: "Fireflies：把一群萤火虫搅乱，看它们又闪到一起",
        summary: "拖动鼠标制造混乱，调按钮和滑块，看零散闪光逐渐形成小团、波浪，最后趋向同步。没有分数和通关，像看一张会慢慢恢复秩序的动态壁画；建议 3–8 分钟，想看原理再读旁边的互动短文。Nicky Case 的经典作品，本期首次推荐。",
        why: "免费作者网页，无需账号；桌面鼠标优先，触屏适配未实测。源码以 CC0-1.0 贡献到公有领域，包含静态网页资源，可自行研究；官网嵌有外部视频，完整离线未验证。它是简化同步模型，不能把图案当真实生物实验结果。没有长期存档承诺，想留住某次布置可自行截图，不依赖浏览器临时状态；本次核验文档和入口，没有实际拖动试玩。",
        meta: ["建议 3–8 分钟 · 鼠标互动", "免费 · CC0-1.0 源码", "经典发现 · 触屏/离线未测"],
        source: "https://github.com/ncase/fireflies",
        sourceLabel: "源码 / CC0-1.0 ↗",
        playUrl: "https://ncase.me/fireflies/",
        playLabel: "打开作者互动网页 ↗"
      },
      {
        category: "浏览器游戏 / 精准平台跳跃",
        level: "趣味发现 · 非今日发布",
        title: "CELESTE Classic：一屏一屏往上爬，冲刺差一点就成功",
        summary: "小小的像素关卡，靠跳跃、贴墙和空中冲刺越过尖刺，顺路挑战难拿的草莓。规则少、重试快，很适合用 5–15 分钟试几屏，也可能在‘再试一次’里多待一会。这里推荐 2015 年 PICO-8 原作，不是后来付费完整版。",
        why: "作者 itch.io 页面提供免费浏览器版，入口可达，无需先安装或登录；桌面方向键配合页面提示的跳跃/冲刺键，手柄与触屏未实测。原作者另公开卡带和代码视图，但该发布页标 No License，未确认可复用授权，不标 MIT；PICO-8 运行环境本身也不等于免费开源。网页离线与跨会话保存未验证，关闭/刷新可能失去本次进度。未实际开局，下面链接均为作者渠道。",
        meta: ["建议 5–15 分钟 · 桌面键盘", "免费原作网页 · 非付费完整版", "卡带可读不等于授权复用 · 未试玩"],
        source: "https://www.lexaloffle.com/bbs/?tid=2145",
        sourceLabel: "原作者发布 / 卡带与授权状态 ↗",
        playUrl: "https://maddymakesgamesinc.itch.io/celesteclassic",
        playLabel: "打开作者免费浏览器版 ↗"
      },
      {
        category: "本地游戏 / 机械编程解谜",
        level: "趣味发现 · 非今日发布",
        title: "Opus Magnum：让机械臂按节拍炼金，再把机器缩小一圈",
        summary: "给机械臂排动作，让它抓取、旋转、拼接原料，造出会循环运转的炼金机器。过关之后还可以追求更少成本、更短周期或更紧凑布局，并把漂亮机构导出 GIF；先留 20–30 分钟玩一关。这是经典开放式解谜，不把它包装成今天的新工具。",
        why: "Zachtronics 官方付费游戏，Steam 需账号；支持 Windows/macOS/Linux 和简体中文，键鼠为推荐输入。商店列 4GB RAM、600MB 空间；价格按所在地区，当前 Steam 的系统条件也要另核，不能照搬旧 Vista 条目。基础单人关卡是本地玩法，离线启动/云存档本次未测试，创意工坊和榜单需联网；未确认整作源码开放许可。不要覆盖唯一解题存档；未购买、安装或试玩。",
        meta: ["建议 20–30 分钟 · 桌面键鼠", "付费 · Windows/macOS/Linux · 中文", "4GB RAM 标称 · 非开源确认"],
        source: "https://store.steampowered.com/app/558990/Opus_Magnum/",
        sourceLabel: "开发商官方发行与配置 ↗",
        playUrl: "https://store.steampowered.com/app/558990/Opus_Magnum/",
        playLabel: "查看平台、价格与购买条件 ↗"
      }
    ],
    deepDive: {
      title: "机器人归一化：先保住小波动，再谈模型规模",
      text: "当一维数据都在 1 附近、变化却很小时，方差公式 E[x²]−E[x]² 会相减两个很接近的数。float32 计算中，小差异可能在舍入后消失，于是标准差被低估甚至归零；下游再归一化，模型看到的尺度就可能失真。LeRobot 本次在平方统计之前转为 float64，是提高累计精度，不是重新设计策略或把训练全改为双精度。建议先选近常量的姿态/动作维度，用原始训练分片对照新旧均值、标准差和归一化分位数，并检查异常值、单位与数据划分。已有检查点应保留其原配统计；如果决定改用重算统计，另存数据版本，再比较训练稳定性和离线动作，不能直接替换实体部署中的尺度配置。双精度也救不回采集端已丢失的信息。本次没有训练或实机结果，长期价值在于把数据质量问题纳入模型实验的回归条件。",
      source: "https://github.com/huggingface/lerobot/commit/dd5313e305ff7aaa5b6c7b4769d1b26650ce250b"
    },
    noise: "判断而非事实：‘恢复成功’‘求到了随机解’‘统计流程跑完’这些状态，容易被误当成正确性的证明。OpenCL 仍需比较恢复后的实际续写；solver 采样仍需看不同解与覆盖率；机器人统计仍需检查近常量维度。这些核对通常比换更大模型更值得先做。也别把透明通道插值当作 AI 恢复了真实边缘，bg2x 保留 alpha 的修复解决了处理链路问题，不证明原图不存在的信息能被准确还原。"
  },
  {
    date: "2026-10-26",
    label: "OCT 26",
    pulse: "今天值得动手的进展，是让组合与复现更可靠：MOSS 权重可以按块混合，多 LoRA 不再误用共享配置，机器人微调和 Windows 依赖也补上了容易踩的坑。10/26 补刊，10/27 回溯整理；技术窗口截至北京时间 10/26 23:59，以一手发布和提交为准，不把当前 Trending 当作 26 日榜单快照。6 条技术信号约 5 分钟读完，另附 3 项可选游戏，共 9 项。8 项按本期推荐路径计入本地部署/采用（6 项技术与 2 款本地游戏），不代表低配即用；具身 1 项为工具链修复，没有新实机成绩。超分方向未收录可核实的独立新模型。",
    metrics: [
      { value: "9", label: "今日条目" },
      { value: "8", label: "本地可部署" },
      { value: "1", label: "具身进展" },
      { value: "1", label: "FPGA / EDA" }
    ],
    items: [
      {
        category: "图像生成 / 模型合并",
        level: "OCT 26 MAIN · 非正式发行",
        title: "ComfyUI：MOSS-Image 可以按 42 个层块分别混合权重",
        summary: "03:42 合入 fe298e4，新增 MOSS 专用模型合并节点：除 42 个主层，还能分别设置文本/视频嵌入、时间嵌入、调制与输出部分的比例。相较 24 日参考图强度和 25 日 Branch 调度，这次操作的是模型权重，不是提示词、参考图或运行分支。",
        why: "适合已有兼容 MOSS 检查点、想比较风格和编辑能力组合的人。GPL-3.0 代码，两个检查点及派生模型许可分别核对；需相应主干，未确认稳定包包含。沿用块合并器，比例 1 保留 model1，0 使用 model2；先测两个端点，再一次只调一个块。不能任意混合不同结构/形状，也不保证能力线性叠加。显存/RAM 取决于两个检查点及加载策略，没有新增量化或统一最低值；保存原模型、固定 seed 与工作流，比较构图和编辑保真度。",
        meta: ["GPL-3.0 · 同结构检查点优先", "42 主层 + 嵌入/调制/输出", "权重合并 ≠ 条件强度 · 未测画质收益"],
        source: "https://github.com/Comfy-Org/ComfyUI/commit/fe298e4e20f1ff26d30e8639267bbd0b57811390"
      },
      {
        category: "扩散模型 / LoRA 组合",
        level: "OCT 26 MAIN · 正确性修复",
        title: "Diffusers 修复共享 LoRA 权重字典被意外消耗",
        summary: "20:04 合入 3b56af0，set_adapters 读取组件权重由 pop 改为 get。多个 adapter 复用同一份组件字典时，先处理的 adapter 不再拿走配置键；新增测试覆盖广播、共享列表、0/0.5 权重、逆序和嵌套块配置。与 20 日 FLUX.3 padding 不同，这是多 LoRA 配置及可复现性的修复。",
        why: "适合用 Python 组合多个风格/角色 LoRA 的生图开发者。Apache-2.0，模型及 LoRA 许可另查；主干修复不等于已进入当前 pip 稳定版。CPU 可检查配置是否被修改，实际出图的 CUDA/其他后端、显存与量化仍依模型，无新硬件门槛承诺。建议把共享配置和每个 adapter 独立深拷贝作对照，固定 seed，测试重复调用和切换顺序；这是让指定权重按预期应用，不是自动提升画质或解决所有 LoRA 冲突。本次未运行模型测试。",
        meta: ["Apache-2.0 · pop → get", "多 adapter 共享配置 · 有回归用例", "不改用户字典 · 无通用画质提升承诺"],
        source: "https://github.com/huggingface/diffusers/commit/3b56af0c5268049588cf470e38955f4c18002498"
      },
      {
        category: "本地 LLM 推理",
        level: "OCT 26 RELEASE · 正式版",
        title: "ExLlamaV3 1.6.5：量化缓存、专家卸载与提示缓存一起修",
        summary: "北京时间 01:35 发布 1.6.5：官方列出量化缓存下的 prefill 显存开销降低、热/稀疏词表 drafting 延迟改善、AVX2/AVX512-BW 推理与专家卸载加载优化；并修复 1.6.4 tokenizer 回归引发的部分提示缓存失败。新增视觉模型解析支持也在内。这是另一套本地推理库，不是重复报道 llama.cpp 的 Hexagon 分核。",
        why: "适合已有 NVIDIA 消费卡、EXL3 模型或 CPU 专家卸载配置的人。MIT；主要为 Windows/Linux CUDA 路径，README 要求 CUDA 12.4+ 与匹配 PyTorch，优先选对应 wheel，PyPI 包可能需编译工具链。EXL3 权重量化与 2–8 bit KV 缓存量化是两件事；实际显存/RAM 由模型、上下文及卸载量决定，无统一最低值。发行说明没有统一倍数或准确率保证；固定量化、上下文和硬件比较峰值显存、首 token/生成延迟、缓存命中，先小模型验证。不是手机/Apple Silicon 开箱方案。",
        meta: ["MIT · CUDA 12.4+ / 匹配 PyTorch", "EXL3 权重 + 2–8 bit KV 缓存", "1.6.4 提示缓存回归修复 · 未本机跑分"],
        source: "https://github.com/turboderp-org/exllamav3/releases/tag/v1.6.5",
        playUrl: "https://github.com/turboderp-org/exllamav3/blob/v1.6.5/README.md",
        playLabel: "官方安装与量化条件 ↗"
      },
      {
        category: "FPGA / HDL 仿真",
        level: "OCT 26 MAIN · 正确性修复",
        title: "Verilator 修复 unpacked array 流拼接到不同位宽的结果",
        summary: "19:47 合入 5dcc718，先按整个 unpacked array 的总位宽打包，再匹配目标位宽，补上较窄目标的截取处理。新回归包含两个 32 位元素流入 96 位目标，以及三个 32 位元素流入 40 位目标；与昨日大 DPI 数组的编译规模优化不同，这次直接影响 SystemVerilog 数据重排结果。",
        why: "适合包格式、总线数据和图像像素打包的验证平台。LGPL-3.0 / Artistic-2.0 双许可；CPU 本地构建，Linux/WSL 方便，无 GPU。回归里的右流宽目标期望 96'h112233445566778800000000，不能照搬普通赋值的补零直觉。建议固定提交，核对 t_stream_unpack_wider.v 的宽/窄目标及左右流方向，再与参考仿真器比较；本次未实际编译/仿真。没有新 FPGA 器件支持、综合资源、时序或上板性能数据。",
        meta: ["SystemVerilog streaming · 位宽正确性", "有宽/窄目标测试 · CPU 本地验证", "非综合 PPA 更新 · 未上板"],
        source: "https://github.com/verilator/verilator/commit/5dcc7183c0ec2e00b39ccdae390dbbd089879138"
      },
      {
        category: "机器人训练 / LoRA",
        level: "OCT 26 MAIN · 工具链修复",
        title: "LeRobot 分清‘从基座新训 LoRA’与‘加载已有 adapter’",
        summary: "22:45 合入 45cca1a：统一 --peft.* 与 --policy.use_peft 的启用语义，并根据 adapter_config.json 区分基座检查点和已训练 adapter，覆盖训练、rollout 与远程推理加载。相较 24 日 Faster-WAM 变体，这次解决的是已有策略微调/部署时认错检查点的问题，没有发布新策略模型。",
        why: "Apache-2.0；需 lerobot[peft]、基座权重和匹配数据，权重/数据许可另核。训练以兼容 Linux/CUDA 环境起步，显存依策略与 batch；LoRA 不保证 24GB 就能跑所有模型。文档明确 LingBot-VA 完整 5B DiT 的 AdamW 训练不适合单张 24–32GB 卡，并需显式指定 LoRA target_modules，不能把 SmolVLA 的默认目标照抄过去。先离线验证基座→adapter 保存→重载和动作维度，再接机器人。本提交没有新增机器人/传感器方案、实机成绩或数据集，硬件成本沿用所选平台，未给出新预算。",
        meta: ["Apache-2.0 · 基座 / adapter 检测", "训练 + rollout + 远程加载一致", "非新权重/实机成绩 · LoRA 目标按策略核对"],
        source: "https://github.com/huggingface/lerobot/commit/45cca1a6ba368cf29cc8b4e0f49a1db875d15f61"
      },
      {
        category: "Python 工具链",
        level: "OCT 26 MAIN · Windows 兼容",
        title: "uv：指定 Windows x64 目标时，别漏掉 AMD64 条件依赖",
        summary: "23:35 合入 7a57801：--python-platform windows 和 x86_64-pc-windows-msvc 的 platform_machine 改用 CPython 对应的 AMD64。之前 x86_64 字符串会漏装以 AMD64 为条件的依赖，或拒绝含该环境标记的 pylock.toml。区别于此前证书、安全和导出性能更新，这次与你的 Windows 部署环境直接相关。",
        why: "MIT / Apache-2.0 双许可，Windows/macOS/Linux 本地 CLI，无 GPU；作用点是显式目标平台的标记计算，不是把你的 CPU 改名，也不只支持 AMD 品牌。新增用例用带 AMD64 条件的 cffi 验证 windows 目标解析。需要这一修复时核对后续发行是否包含该提交；原环境先保留，用临时环境对照条件依赖和锁文件，不为小修复盲升整个训练栈。本次未运行 uv 上游测试。",
        meta: ["MIT / Apache-2.0 · 无 GPU", "Windows x64 目标 · AMD64 环境标记", "避免漏依赖 · 主干不等于已发行"],
        source: "https://github.com/astral-sh/uv/commit/7a57801d1fa890d714f614255d44b6ee26a476b0"
      },
      {
        category: "本地游戏 / 微型恐怖解谜",
        level: "OCT 26 RELEASE · 趣味加餐",
        title: "Playable Archive：一小时内看完一段诡异录像档案",
        summary: "DarkStone Digital 在北京时间 26 日 23:00 宣布免费上线：围绕旧房、神秘物件和异常录像进行第一人称探索与解谜。官方写明约 30–60 分钟，而且没有存档，必须一口气玩完；想找一段短恐怖体验可以选它，怕惊吓就跳到下面两项。含暴力、粗口和神秘仪式题材。",
        why: "官方 Steam 免费发行，Windows 10+；最低列双核 2.4GHz、6GB RAM、GTX 960、2GB 空间。桌面键鼠为建议路径，手机/手柄与离线启动未核验；需要 Steam 账号及客户端下载，不是网页即玩。未确认开放源码或自由复用许可，免费不等于开源。源码链接不伪造，下面只给开发者官方发行入口。因为无存档，退出可能要重来；本次未安装、试玩或验证时长。",
        meta: ["建议预留 30–60 分钟 · 无存档", "免费 Steam · Windows · 非开源确认", "含恐怖/暴力题材 · 未实际试玩"],
        source: "https://store.steampowered.com/app/5356470/Playable_Archive/",
        sourceLabel: "开发者官方发行与配置 ↗",
        playUrl: "https://store.steampowered.com/app/5356470/Playable_Archive/",
        playLabel: "查看免费游戏 / 安装条件 ↗"
      },
      {
        category: "浏览器游戏 / 三消生存",
        level: "趣味发现 · 非今日发布",
        title: "Gridland：白天消方块盖房，夜里还是这盘方块救命",
        summary: "同一张三消棋盘，白天用来收集资源和建设，夜晚变成战斗与生存的工具。它会把熟悉的交换方块玩法慢慢拧出另一种节奏，先玩 10–15 分钟发现变化就好。来自 A Dark Room 作者，但这次是不同作品；经典发现，不是今天新发行，也不剧透后面的发展。",
        why: "作者免费网页可达，未见账号门槛，建议桌面鼠标交换相邻方块；手机触控和离线运行本次未验证。源码为 MPL-2.0，不是 MIT；有旧构建说明，但没有代安装依赖或自托管。官网页面依赖脚本，本次仅核验入口与代码，没有实际开局；具体存档/跨设备迁移未实测，别把临时浏览器或清缓存后的进度当可靠备份。无需下载不明安装器。",
        meta: ["建议 10–15 分钟 · 桌面鼠标", "MPL-2.0 · 免费官方网页", "手机/离线/存档迁移未验证"],
        source: "https://github.com/doublespeakgames/gridland",
        sourceLabel: "源码 / MPL-2.0 许可 ↗",
        playUrl: "https://gridland.doublespeakgames.com/",
        playLabel: "打开作者浏览器版 ↗"
      },
      {
        category: "本地游戏 / 规则推箱子",
        level: "趣味发现 · 非今日发布",
        title: "Baba Is You：墙挡路？把‘墙不能过’的规则推开",
        summary: "关卡规则本身就是能推动的文字块：你可以改变谁由你控制、什么能穿过、什么算胜利。好玩之处是发现解法不只在走位，还在改写这关的语法；建议 15–30 分钟玩几关，卡住就换一关。2019 年经典作品，本期首次推荐，非当日热点。",
        why: "Hempuli 官方付费游戏，Steam 支持 Windows/macOS/Linux、简体中文；账号与价格以所在区商店为准，不是免费试玩。桌面键盘优先，商店列最低 1GB RAM/200MB 空间，旧系统列表不等于当前 Steam 客户端仍支持。本地单人玩法不依赖联机，离线启动与云存档未实测；手机原生版和 Remote Play 是不同渠道，本卡只推荐桌面官方发行。未确认整作源码开放或可复用许可。未购买、安装或试玩；换设备先核对存档备份。",
        meta: ["建议 15–30 分钟 · 键盘解谜", "付费 · Windows/macOS/Linux · 中文", "非开源确认 · 不照搬旧系统最低配置"],
        source: "https://store.steampowered.com/app/736260/Baba_Is_You/",
        sourceLabel: "开发者官方发行与配置 ↗",
        playUrl: "https://store.steampowered.com/app/736260/Baba_Is_You/",
        playLabel: "查看平台、价格与购买条件 ↗"
      }
    ],
    deepDive: {
      title: "多 LoRA 的可复现性：共享配置为什么会改变结果",
      text: "Diffusers 这次修复只有一行核心改动，却揭示了组合系统的常见问题：调用者把同一个字典交给多个 adapter，读取方若用 pop 取值，第一个 adapter 会改变后面看到的输入，配置便从‘说明书’变成了会被消耗的状态。改为 get 后，读取不再删除键；新测试不只检查能否运行，还比较共享配置与独立副本的结果、交换 adapter 顺序，并断言调用者字典保持原样。对你的多风格、角色或局部块权重实验，建议保存一组固定模型/LoRA、seed、提示词和调度器，分别测试独立深拷贝、广播同一字典、共享列表与重复调用；包含零权重及嵌套块配置。比较容差内的输出，不要求跨硬件位级一致。它只能修正权重分发，不能证明不同 LoRA 在语义上兼容。下一步先在最小工作流确认配置和输出，再扩大到日常模板；本次未下载权重或运行上游测试。",
      source: "https://github.com/huggingface/diffusers/commit/3b56af0c5268049588cf470e38955f4c18002498"
    },
    noise: "判断而非事实：‘有 LoRA / 有量化 / 能合并’常被过度理解成低门槛和稳定增益。LeRobot 的目标模块仍要匹配策略，ExLlamaV3 的缓存量化不等于权重量化，MOSS 分块合并也不保证两种能力相加。比看演示更有价值的，是核对检查点、配置是否被修改、版本与资源占用，再用同一组任务回归。趣味内容同理：免费不等于开源，30 分钟游戏也不一定能随时存档。"
  },
  {
    date: "2026-10-25",
    label: "OCT 25",
    pulse: "今天的实用信号是把已有能力接好：生图工作流按需选分支，端侧注意力更充分利用核心，HDL 仿真减少生成代码膨胀，本地会议工具则让答案能回到录音核对。研究截止北京时间 10 月 25 日 10:41：5 条技术信号，另附 3 项未推荐过的经典趣味发现，共 8 项；技术重点约 5 分钟，游戏可选阅读。7 项有本地运行路径（5 项技术工具、Lenia 的 Python 版与 SuperTux），不代表低配即用。本期进入 10/25–10/31 新周，旧周仍保留。超分与具身方向未核实到足够重要的新进展，不将榜单热度当新发布。",
    metrics: [
      { value: "8", label: "今日条目" },
      { value: "7", label: "本地可部署" },
      { value: "0", label: "具身进展" },
      { value: "1", label: "FPGA / EDA" }
    ],
    items: [
      {
        category: "图像生成 / 工作流控制",
        level: "OCT 24 MAIN · 非今日发布",
        title: "ComfyUI Branch：给一张工作流命名多个可选入口",
        summary: "昨日 08:24 合入 dea870e：实验性 Branch 节点按名称选择已连接输入，支持 1–32 个同类型分支，并只请求所选的 lazy 输入。相较昨日 MOSS 参考图控制，这是工作流调度的新能力，可在不同处理路径之间切换；不是新生图模型，也不是所有分支都跑完再选结果。",
        why: "适合维护多套参考图、预处理或模型路径的 ComfyUI 用户。GPL-3.0；需相应主干与前端控件，未确认稳定包已包含。节点本身不要求额外 GPU，整条图的系统、显存和模型许可仍取决于所选路径；共享上游或其他输出被请求时仍可能执行，不能承诺整图省多少显存。未连接或名称不存在会报错。建议复制工作流、固定 seed，逐分支核对输出与执行记录，再接入常用模板。",
        meta: ["GPL-3.0 · 实验性主干节点", "命名选择 · 1–32 分支 · lazy 输入", "无通用显存/速度承诺"],
        source: "https://github.com/Comfy-Org/ComfyUI/commit/dea870e1a36614b3614c0008a820734d0fecdf4f"
      },
      {
        category: "FPGA / HDL 仿真",
        level: "OCT 25 MAIN · 非正式发行",
        title: "Verilator：大 DPI 数组不再展开成海量转换语句",
        summary: "06:03 合入 e4d92cb：DPI unpacked array 参数转换从逐元素生成语句，改为按数组维度生成循环，避免大数组导致巨大 C++ 函数和慢编译。区别于 23 日的仿真线程同步，这是 SystemVerilog 与 C/C++ 交互处的编译规模问题，适合图像帧缓冲、内存模型及大批数据的验证平台。",
        why: "Verilator 为 LGPL-3.0 / Artistic-2.0 双许可；CPU 编译即可，Linux/WSL 是方便的复现环境，无 GPU 或上板要求。固定该提交及相同 C++ 编译器，用现有 DPI 测试比较生成文件大小、编译时间、峰值 RAM，并检查输入/输出/inout、多维数组的结果。提交给出机制修复，没有公布统一提速倍数；转换仍要遍历数据，不等于零拷贝，也不承诺仿真运行更快。没有新增 FPGA 器件、综合时序或资源数据。",
        meta: ["SystemVerilog DPI · 按维生成循环", "CPU / Linux 或 WSL · 无新器件", "编译规模优化 ≠ 零拷贝或实测倍数"],
        source: "https://github.com/verilator/verilator/commit/e4d92cb084ce5ed45e244f5ee14d6bc71c26b063"
      },
      {
        category: "本地 LLM 推理",
        level: "OCT 25 MAIN · 非正式发行",
        title: "llama.cpp Hexagon：KV 头少，也让更多 DSP 核心参与",
        summary: "03:19 合入 78a8ae1，HMX Flash Attention 增加 KV-head team split：当 KV 头数少于可用核心时，让多个核心协作一组头；可均分时仍按头拆分。相较 23 日算子融合，这次改善多核工作分配，针对部分 GQA 模型可能闲置核心的问题，而非新增手机全机型支持。",
        why: "适合已有兼容 Qualcomm Hexagon/HMX 开发环境的人，普通桌面 CPU 用户不必为此换后端。MIT 运行时，模型许可另查；需匹配设备、DSP runtime、构建与算子支持，不能仅凭‘骁龙’判断可运行。开关统一为 GGML_HEXAGON_FA_SPLIT，默认 1，0 回到 token-split；旧 FA_HEAD_SPLIT 环境变量不再读取。模型量化、上下文决定 RAM，无通用最低值。本次未公布可泛化性能数据，建议固定模型/上下文、对照 0/1，测正确性、prefill/decode 延迟与发热。",
        meta: ["MIT · Hexagon HMX 特定后端", "KV-head / team split · 新统一开关", "未做设备实测 · 非全手机承诺"],
        source: "https://github.com/ggml-org/llama.cpp/commit/78a8ae14be559b45f5f13ddee82c188b683d5d8d"
      },
      {
        category: "本地语音 / 会议记录",
        level: "OCT 24 RELEASE · 非今日发布",
        title: "Parley 0.5.2：本地会议问答能跳回录音，旧说话人标签可重算",
        summary: "昨晚 19:50 发布正式版：旧会议可从保存的音频重做说话人识别，保留转写文本和已命名身份；章节、书签、问答引用会从对应录音位置播放，搜索能跳到匹配行。它是 Linux 原生 Rust/GPUI 工具，用 Whisper、说话人识别和本地模型完成会议记录；值得关注的是查证与纠错链路，不把作者个案当识别率基准。",
        why: "MIT，Linux x86_64、glibc 2.39+、PipeWire；提供 AppImage，转写可用 Vulkan/CUDA 或 CPU，当前不适合直接在 Windows/手机安装。官方列默认 Whisper large-v3-turbo-q5_0 文件约 547MB，摘要 Gemma 3 1B 约 1GB 内存；这是组件数据，不是整机最低 RAM，权重许可另核。首次下载模型需联网，之后选本地 provider 可在本机处理；主动配置远程模型会发送相应内容。无需账号、无遥测为官方声明，未做流量审计。MCP 可读本地会议库，开放前明确客户端访问范围；先备份会议并告知参与者，再用短录音核对人名、引用与导出。",
        meta: ["MIT · Linux x86_64 / PipeWire", "AppImage · CPU / Vulkan / CUDA", "组件内存不等于整机最低值 · 未安装实测"],
        source: "https://github.com/Hankanman/Parley/releases/tag/v0.5.2",
        sourceLabel: "正式版 / 新增与修复 ↗",
        playUrl: "https://meetparley.app/docs/models.html",
        playLabel: "官方模型与部署条件 ↗"
      },
      {
        category: "LLM 推理服务",
        level: "OCT 25 MAIN · 迁移预告",
        title: "vLLM 开始弃用 LM Format Enforcer，先回归约束输出",
        summary: "06:19 合入 4e59165，公告计划从 v0.33.0 警告、v0.34.0 要求显式选择、v0.35.0 移除 LM Format Enforcer 后端；这是主干中的版本路线，不宣称这三个版本已全部发布。和 22 日 late chunking 不同，此次影响 JSON schema / regex 等结构化输出的服务兼容性。",
        why: "适合依赖约束输出、工具参数或批量抽取的服务开发者。Apache-2.0；仍依 vLLM 支持的 Linux/加速器与模型配置部署，不因改后端降低显存门槛。官方建议在线/离线配置改 auto，也可显式选 xgrammar 或 guidance。Python 风格正则与替代后端的 Rust 风格不同，可接受 token 和输出格式也可能变；auto 的选择还可能跨版本变化。先用已有 schema、正则、边界输入测成功率与内容含义，固定版本/后端并保留旧配置回滚。格式合法不等于事实正确或工具执行已获授权。",
        meta: ["Apache-2.0 · 结构化输出迁移", "0.33→0.34→0.35 为公告路线", "正则语法差异 · 固定后端并回归"],
        source: "https://github.com/vllm-project/vllm/commit/4e591657157a021cab997f911d67f50c0d18a71e"
      },
      {
        category: "人工生命 / 连续元胞自动机",
        level: "趣味发现 · 非今日发布",
        title: "Lenia：养一缸会游动、分裂又突然消失的数学生物",
        summary: "先加载一个生命体预设，再微调生长参数，看它游动、变形或崩散；也可以暂停、单步观察和随机播种。好玩在同一套规则竟能长出像微生物的东西，建议先花 5–15 分钟乱调再看原理。它是经典人工生命项目，不是今日新算法或真正生物。",
        why: "作者免费网页入口可达，无需账号；桌面鼠标/键盘优先，手机布局与性能未验证。MIT 源码，另有可本地运行的 Python 版本，但需自己准备依赖；网页版有外部脚本，未确认断网可用，不能因源码开放就称网页自动离线。大网格或统计/3D 显示可能较慢，建议小场景起步。可复制细胞状态再保存到本地文件，不把浏览器缓存当永久存档；本次只核验入口与文档，未实际试玩。",
        meta: ["建议 5–15 分钟 · 桌面浏览器", "MIT · 免费 · 无账号入口", "Python 可本地部署 · 网页离线未测"],
        source: "https://github.com/Chakazul/Lenia",
        sourceLabel: "源码 / MIT 许可 ↗",
        playUrl: "https://chakazul.github.io/Lenia/JavaScript/Lenia.html",
        playLabel: "打开作者互动实验 ↗"
      },
      {
        category: "创意编程 / 对称绘画",
        level: "趣味发现 · 非今日发布",
        title: "Silk：随手一划，就织出发光的对称图案",
        summary: "用鼠标拖出流动的彩色丝线，切换镜像、旋转对称和颜色混合，画一张像星云或发光生物的图。没有输赢，适合 2–5 分钟放空；空格重来，Z 撤销，也能把画保存成图片。这是经典互动网站，不包装成今天的技术突破。",
        why: "作者官网可达，网页体验入口未见账号或付费要求；桌面鼠标优先，触屏、离线与移动应用价格未核验。未确认整站源码及可复用授权，不能标开源；网站对分享作品的 Creative Commons 说明也不等于网站代码许可。建议用站内 Save Picture 及时保存，不依赖页面或浏览器存储保留创作。未实际绘画或验证下载操作；只推荐官方网页，不要求装插件、登录或上传私人图片。",
        meta: ["建议 2–5 分钟 · 鼠标拖画", "免费网页入口 · 源码授权未确认", "及时保存图片 · 未实际试玩"],
        source: "https://weavesilk.com/",
        sourceLabel: "作者网站 / 操作与作品说明 ↗",
        playUrl: "https://weavesilk.com/",
        playLabel: "打开 Silk 画一张 ↗"
      },
      {
        category: "本地游戏 / 横版闯关",
        level: "趣味发现 · 非今日发布",
        title: "SuperTux：让企鹅滑坡、滚石、跳过一整座岛",
        summary: "经典 2D 跑跳游戏：踩敌人、找隐藏路线，用滑坡、下蹲和新能力探索关卡；0.7.0 还重做了剧情关与关卡编辑器，加入本地多人。先挑一关玩 10–20 分钟即可，也可以慢慢找收集品。稳定版是 3 月旧发行，今天首次推荐，不冒充近期更新。",
        why: "免费开源，代码 GPL-3.0，许多素材另有 CC BY-SA 等许可，复用逐项核对。官方 v0.7.0 提供 Windows 安装/便携包、macOS Intel/ARM、Linux 和 Android APK；桌面键盘/手柄，手机触控适配与具体硬件本次未测。本地基础关卡可离线玩，不需游戏账号，下载及可选扩展需联网。官网还链接浏览器版，但未确认与 0.7.0 内容一致；此卡以官方原生发行作为推荐路径。旧版剧情存档可能不兼容，先备份，不覆盖唯一存档；未代安装或实际试玩。",
        meta: ["建议 10–20 分钟 · 桌面/Android", "免费 · GPL-3.0 代码 / 素材另核", "本地离线 · 0.7.0 旧存档兼容边界"],
        source: "https://github.com/SuperTux/supertux",
        sourceLabel: "官方源码 / 许可与项目 ↗",
        playUrl: "https://github.com/SuperTux/supertux/releases/tag/v0.7.0",
        playLabel: "官方下载 / 按平台选包 ↗"
      }
    ],
    deepDive: {
      title: "Verilator DPI：优化生成程序的规模，也是一种性能工程",
      text: "这次值得精读的是生成器，而不是某条更快的算术指令。旧实现按数组元素生成转换语句，数组越大，交给 C++ 编译器的函数越庞大；新实现为每一维生成循环，用索引对应内部多维布局和 DPI 的线性表示，保留元素转换，却不再让顶层代码随元素数展开。收益首先指向生成代码规模和编译资源，运行时仍有数据遍历，不能推导出零拷贝或更低仿真延迟。建议做一个可控的多维 DPI 数组示例，逐步增大尺寸，分别记录生成 C++ 大小、生成/编译耗时、峰值内存及仿真输出；再覆盖 input/output/inout、位向量和结构体。固定父提交与新提交、相同编译器/选项，才知道问题是否真正缓解。本次仅审阅提交，没有编译测试、跑仿真或上板。",
      source: "https://github.com/verilator/verilator/commit/e4d92cb084ce5ed45e244f5ee14d6bc71c26b063"
    },
    noise: "判断而非事实：‘结构化输出’容易被当作 Agent 可靠性的保证。vLLM 的迁移提示恰好说明，后端一换，正则语义、允许的 token 和格式都可能变化；JSON 能解析仍不能保证内容正确、调用适当或权限成立。更值得保留的是固定版本、真实边界输入的回归集、失败记录与回滚路径。类似地，端侧多核优化要看设备实测，机器人登榜要看新增代码、权重和实机证据，不能用热度填补缺失的验证。"
  },
  {
    date: "2026-10-24",
    label: "OCT 24",
    pulse: "今天最有用的变化在可控性与边界：图像编辑能区分参考图的不同作用，画布增强说明了真实限制，机器人加速也必须先确认权重和测试条件。研究截止北京时间 10 月 24 日 10:07：5 条技术信号，另附 3 项趣味发现，合计 8 项。技术重点约 5 分钟，游戏可选阅读；6 项计入本地部署/采用（5 项技术工具与 Turing Complete），不是低配即用承诺。超分检索未核实到足够重要的独立新模型，今天用有实质更新的图像增强工具补充，明确不冒充超分或真实去雾。",
    metrics: [
      { value: "8", label: "今日条目" },
      { value: "6", label: "本地可部署" },
      { value: "1", label: "具身进展" },
      { value: "1", label: "FPGA / EDA" }
    ],
    items: [
      {
        category: "图像生成 / 条件控制",
        level: "OCT 24 MAIN · 非正式发行",
        title: "MOSS-Image 编辑：参考图强度与 VAE 输入可以分开控制",
        summary: "01:52 合入 ComfyUI 9fe7ef7：实验性编辑编码节点新增 image_strength 与可选 VAE。没有 VAE 时，参考图只送入文本编码器；适用格式中，强度通过图像 token 的注意力偏置调整。相较 20 日颜色/深度条件和昨日 FLUX.2 VAE 优化，这是 MOSS 编辑参考路径的新控制，不是重复发布模型。",
        why: "适合已有 MOSS 编辑 LoRA 工作流的人。ComfyUI 代码 GPL-3.0，模型/LoRA 许可分别核对；需匹配训练时的 edit_format，不能把 image_strength 当通用去噪强度。0 会在文本编码路径忽略参考视觉输入，但若接着 VAE，参考 latent 仍可能存在，不能理解成彻底移除参考图。模型算力、显存/RAM依检查点、参考尺寸与 backend，无统一最低值或新量化承诺；该节点仍标实验性。先固定 seed 分别比较有/无 VAE 和强度 0/1，检查负向条件与构图，勿把主干支持当稳定版本已有。",
        meta: ["GPL-3.0 · 实验性主干节点", "可选 VAE · 文本视觉与 latent 路径不同", "image_strength ≠ 通用去噪强度"],
        source: "https://github.com/Comfy-Org/ComfyUI/commit/9fe7ef764d0452dcc9dcb925efd076d4e68eece1"
      },
      {
        category: "图像增强 / 局部对比",
        level: "OCT 24 MAIN · 非正式发行",
        title: "InvokeAI 把 Texture、Clarity、Dehaze 放进图层与组",
        summary: "09:20 合入 bd7dde1，新增画布图层/组的纹理、清晰度与去雾调整，细节与局部对比可在画布上非破坏性配置。区别于 18 日 FLUX VAE 分块，这次是像素处理工具；Dehaze 官方明确只是对比度/色彩的审美近似，不估计真实雾气、不恢复丢失细节，也不是 AI 超分。",
        why: "适合本地修图、生图后的细节调整。Apache-2.0；这是本地图像数值处理，不需为每项加载扩散权重，但 Invoke 的其他生成任务仍取决于 GPU。文档限制可见内容跨度不超过 4096×4096：超限或画布内存不足时会警告，并拒绝相关生成/导出/合并等操作，不是悄悄降级成功。旧版在项目曾用过这些调整后，即使移除也会拒绝打开，先备份再试；PSD 不支持组调整，导出后外观可能不同。未给出统一最低 RAM或本机性能验证，主干功能不等于已进入稳定包。",
        meta: ["Apache-2.0 · 画布图层/组调整", "4096×4096 限制 · 非物理去雾", "项目旧版兼容边界 · PSD 组效果差异"],
        source: "https://github.com/invoke-ai/InvokeAI/commit/bd7dde11b54200774816eea67386f4d23921f80d"
      },
      {
        category: "FPGA / 综合工具链",
        level: "OCT 24 MAIN · 非正式发行",
        title: "Yosys：real 常量作条件时，按是否为零折叠",
        summary: "凌晨合入的 a7e6ec5 / #6258 修正前端对 real 条件的常量处理：0.5 等非零 real 可驱动条件折叠，不必先错误地当作整数。新增测试覆盖 generate、常量函数中的 while/if，并用 SAT 验证预期输出。与前两天的 BTOR2 导出和仿真同步优化不同，这是综合前端的常量语义覆盖。",
        why: "适合在参数、常量函数和生成逻辑中使用 real 的 HDL 工程。ISC；CPU 上固定提交运行测试即可，Linux/WSL 方便，无 GPU。这里是 elaboration/常量折叠，不是让 FPGA 获得运行时实数运算硬件；也没有新器件、综合时序或 LUT/BRAM 数据。建议对照 0.0、0.5 与整数条件，运行 tests/verilog/real_bool_condition.ys 并检查生成网表；仓库另补 Icarus 对照测试，本次未实际运行或上板。",
        meta: ["ISC · 常量 real 条件语义", "有 generate/函数/SAT 测试", "非运行时实数硬件 · 无新 PPA"],
        source: "https://github.com/YosysHQ/yosys/commit/a7e6ec5772f2157e5bf52a8bfd91d080aa81b093"
      },
      {
        category: "机器人学习训练",
        level: "OCT 23 MAIN · 非今日发布",
        title: "LeRobot 加入 Faster-WAM 变体，但没有配套训练好权重",
        summary: "昨晚 21:00 合入 d3793b7，针对 arXiv:2608.02365 加入浅动作专家、跨视频层 KV 融合与位置对齐等可选配置，默认全部关闭。区别于昨日 WALL-OSS 集成，是另一条世界动作模型路线；也不是同名的 arXiv:2608.04404。转换旧 Fast-WAM 权重后需要微调，不能假设原策略行为不变。",
        why: "适合有训练资源的研究者，不是新手开箱演示。LeRobot 实现依其 Apache-2.0 Fast-WAM 代码与论文，原作者 FasterWAM 仓库则有 PolyForm Noncommercial 限制，须分清来源。LeRobot 此处未发布训练好的 Faster-WAM 权重；CUDA、数据和显存依训练配置，不能拿提交标题的 A100 倍数当消费卡或实机复测。原论文仿真为 LIBERO/RoboTwin，另有 Franka Panda、夹爪、D405/D435 双 RGB 视角实体实验，但本次软件集成没有新增这些实机结果或公开硬件成本/演示数据。先验证权重加载与离线动作，再训练并评测。",
        meta: ["LeRobot Apache-2.0 实现 · 原仓另有非商业许可", "无配套新训练权重 · 转换需微调", "旧论文实机 ≠ 本次集成验证"],
        source: "https://github.com/huggingface/lerobot/blob/d3793b7e36522321c1c455f0dc4826db3793dceb/docs/source/policy_fastwam_README.md",
        playUrl: "https://arxiv.org/abs/2608.02365",
        playLabel: "对应论文 / 仿真与实体边界 ↗"
      },
      {
        category: "本地语音 / 语音合成",
        level: "OCT 24 MAIN · 非正式发行",
        title: "llama.cpp 新增 Soprano TTS：80M 英语固定音色走 GGUF",
        summary: "07:09 合入 9ae73e6，支持 Soprano-80M / 1.1-80M 的语言骨干和 Vocos 解码器转换、音频图与 llama-tts。新增的是 llama.cpp 集成，1.1 模型本身早在 1 月发布；区别于 21 日实时转写，这是文本生成语音，不是语音识别。",
        why: "适合本地英语朗读、提示音与小型离线工具。llama.cpp 代码 MIT，Soprano 模型卡为 Apache-2.0。须同时转换同一目录的骨干与 decoder.pth 为 GGUF/mmproj；示例骨干 F32、解码器 F16，不能只下载一个普通文字 GGUF 就跑。当前集成为英语规范文本、固定音色，不支持 speaker file，lang 参数不用于多语言。CPU 可作验证起点，具体 GPU 图支持与内存按构建核验；上游速度/低内存宣传不是本次 GGUF 实测。解码器一次处理整句话，stream 模式也在 flush 后单块输出，不承诺逐 token 即时播音。",
        meta: ["MIT 运行时 · Apache-2.0 权重", "英语固定音色 · 双文件匹配", "整句解码 · 未测最低 RAM/延迟"],
        source: "https://github.com/ggml-org/llama.cpp/commit/9ae73e68f5a78933c0d988bbd17bf4647ad6a0b2",
        playUrl: "https://huggingface.co/ekwek/Soprano-1.1-80M",
        playLabel: "原模型卡 / 发布日期与许可 ↗"
      },
      {
        category: "浏览器游戏 / 体素竞技",
        level: "趣味发现 · 非今日发布",
        title: "Spadefall：打不过这堵墙？直接挖个门",
        summary: "在会被破坏和重建的方块地图里对战：铲掩体、挖通道、搭一段墙，再和机器人或朋友交火。比纯拼枪多一点临场施工的乐趣；先试 10–15 分钟。核验的最近提交在 21 日，属于近期发现，不当成今天的新发布。",
        why: "作者官方网页可达，桌面 WASD+鼠标，需 WebGL/浏览器鼠标控制；手机未验证。无需为体验安装软件；有单人 bots、私人房间和公共对战，在线 WebRTC 可能暴露对等连接信息，优先单人了解规则。源码公开但为 PolyForm Noncommercial 1.0.0，不是无限制商用开源；本地运行还需静态服务器，未代开端口或验证离线。网页体验入口未见付费/账号门槛，实际流程未试玩；有匿名玩法统计及退出选项，个人记录留在当前浏览器，清缓存可能丢失。",
        meta: ["建议 10–15 分钟 · 桌面键鼠", "源码公开 · PolyForm Noncommercial", "官方网页可达 · 未试玩/未测联机"],
        source: "https://github.com/brookskc/spadefall",
        sourceLabel: "源码 / 非商业许可 ↗",
        playUrl: "https://spadefall.io/",
        playLabel: "打开作者游戏页 ↗"
      },
      {
        category: "浏览器游戏 / 时间解谜",
        level: "趣味发现 · 非今日发布",
        title: "Borrowed Seconds：冻住障碍三秒，再用自己的三秒偿还",
        summary: "把移动障碍暂时冻住来过路，但稍后自己也会被冻结；关键是让‘还时间’恰好发生在安全处，甚至把它变成解题步骤。可倒带重新试，不需要一次成功；建议先玩 5–15 分钟。这是 10 月项目的趣味发现，不是今日发行。",
        why: "作者提供免费浏览器体验，无需先安装；需 WebGL 2，首载约 18MB。桌面 WASD/方向键移动、鼠标或空格借时间；文档对触控支持存在前后冲突，手机体验未核验。源码公开但 README 明确尚未选许可证、保留全部权利，不能标 MIT 或自由复用。原生 v0.1.0 是 4 日旧构建，不等于官网较新的玩法；作者还说明主要为脚本测试、缺少人工试玩。未实际游玩/验证解算器保证；网页进度单独存在浏览器，清站点数据会清存档，离线未核验。",
        meta: ["建议 5–15 分钟 · 桌面键鼠优先", "源码可读但未授权复用", "WebGL2 · 旧原生发行不等于当前网页"],
        source: "https://github.com/nearbycoder/BorrowedSeconds",
        sourceLabel: "源码 / 状态与权利说明 ↗",
        playUrl: "https://nearbycoder.github.io/BorrowedSeconds/",
        playLabel: "打开作者浏览器版 ↗"
      },
      {
        category: "电路解谜 / CPU 架构",
        level: "趣味发现 · 非今日发布",
        title: "Turing Complete：给你的 FPGA 兴趣加一点闯关动力",
        summary: "从 NAND 门逐步搭出算术、存储和自己的 CPU，再为它设计指令与程序。和之前的免费 NandGame 属于相近兴趣但不同作品，这次是本地商业游戏，带更完整的构建空间；建议用 20–30 分钟试一段电路关卡，不把通关当作 HDL 工程验证。",
        why: "LevelHead 官方 Steam 发行，付费购买并需 Steam 账号；价格以所在地区商店为准，不是免费网页试玩。支持 Windows/macOS/Linux，键盘鼠标；商店最低 Windows/Linux 2GB RAM、集显级配置，macOS 标 Apple Silicon/4GB，实际兼容未验证。Steam 客户端当前 Windows 路径按 Windows 10+ 考虑，不照搬游戏页旧系统列表。未确认开放整作源码或可复用许可。属于本地单人游戏，离线启动/平台许可验证和云存档本次未测；不代购买、安装或登录，换版本前备份电路与进度。",
        meta: ["建议 20–30 分钟 · 本地键鼠", "付费 Steam · 非开源确认", "Windows/macOS/Linux · 未安装试玩"],
        source: "https://store.steampowered.com/app/1444480/Turing_Complete/",
        sourceLabel: "开发商官方发行页 ↗",
        playUrl: "https://store.steampowered.com/app/1444480/Turing_Complete/",
        playLabel: "查看平台、价格与购买条件 ↗"
      }
    ],
    deepDive: {
      title: "Faster-WAM 的长期价值：让浅动作模块读取深视频表征",
      text: "对应 arXiv:2608.02365 的方法，不只是把动作网络砍短：Lite KV-Fusion 按注意力头融合不同视频层的缓存，浅动作专家仍能读取深层信息；位置编码也需从视频的三维时空坐标对齐到动作时间轴。论文还将语言与本体状态先送进世界模型，而不是再直连动作专家。值得研究的是接口能否保留已有表征，而非单看层数。LeRobot 的可选实现提供实验入口，但新融合参数需要训练，默认关闭保证兼容不等于开关一开就保留原策略性能。建议先在固定仿真任务、相同视觉骨干下比较成功率、每阶段耗时与峰值显存，再评估实体闭环；不要把原 Fast-WAM 的 LIBERO 成绩当 Faster-WAM 新权重成绩。本次没有训练、跑仿真或实机复现，也没有验证 A100 标题倍数。",
      source: "https://arxiv.org/abs/2608.02365"
    },
    noise: "判断而非事实：接口叫‘stream’或‘Dehaze’，不代表具备用户直觉中的全部能力。本次 llama.cpp Soprano 在整句 flush 后才输出单块音频；Invoke 的 Dehaze 是对比/色彩近似，不恢复真实丢失信息。类似地，源码可见不等于开源许可：Spadefall 限非商业，Borrowed Seconds 尚未授权复用。把这些边界先说清，比把名称和演示当作可部署、可商用、可验证的能力更有价值。"
  },
  {
    date: "2026-10-23",
    label: "OCT 23",
    pulse: "今天更值得关注的是部署链路变得可用：视觉 VAE 减少中间开销、Fibo 补上训练入口、端侧融合继续推进，机器人模型也进入统一工具链。研究截止北京时间 10 月 23 日 12:56：6 条技术信号，另附 3 项未推荐过的经典趣味发现，合计 9 项；技术重点约 5 分钟，游戏为可选加餐。7 项计入本地部署/采用（6 项技术工具与 Unciv），不代表都适合低配电脑。超分方向已检索，但没有核实到足够重要的新发布，不以旧论文或普通依赖更新填空。",
    metrics: [
      { value: "9", label: "今日条目" },
      { value: "7", label: "本地可部署" },
      { value: "1", label: "具身进展" },
      { value: "1", label: "FPGA / EDA" }
    ],
    items: [
      {
        category: "图像生成 / 工作流",
        level: "OCT 23 MAIN · 非正式发行",
        title: "ComfyUI：FLUX.2 VAE 改走融合与行条带路径",
        summary: "10:41 合入 d07dff4：通过 comfy-kitchen 融合归一化等计算、按行条带执行部分卷积并复用缓冲。支持 CUDA FP16/BF16 的相应路径；ROCm 的融合路径要求 FP16 和可用的 RDNA3+ 内核。区别于前几天的模型接入，这是图像编解码执行层变化，不是新的超分模型。",
        why: "适合本地 FLUX.2 工作流。ComfyUI 代码 GPL-3.0，权重许可另查；有对应 GPU、PyTorch/ROCm 与 comfy-kitchen 才能走新分支，CPU/其他精度不会因此自动加速。代码还调整了解码内存估算，但不是实测显存减少四倍的证据，未给出统一最低显存/RAM或同条件性能表。建议独立环境固定提交，分开测 VAE 与全流程的首张/热启动耗时、峰值显存和图像误差；没有量化或手机即装即用承诺。",
        meta: ["GPL-3.0 代码 · GPU 条件路径", "CUDA FP16/BF16 · ROCm FP16 条件支持", "估算调整 ≠ 四倍实测收益"],
        source: "https://github.com/Comfy-Org/ComfyUI/commit/d07dff4565ea9804277fff8cdfa0c817e08c3d44"
      },
      {
        category: "扩散模型工具链",
        level: "OCT 22 MAIN · 非今日发布",
        title: "Fibo 2：Diffusers 补齐文生图与图像编辑 LoRA 训练",
        summary: "昨晚 21:16 合入 48cdbae，新增两份 DreamBooth LoRA trainer 和加载支持：只训练 transformer 适配器，冻结文本编码器和 VAE。相较 21 日仅介绍 Fibo 推理/节点接入，这是训练链路的明确新增进展；不是再把原模型发布算一次热点。",
        why: "适合定制风格或编辑能力的人。代码 Apache-2.0，基础权重仍需门控与非商业/商业协议核验；LoRA 代码开源不改变基础模型授权。要求源码版 Diffusers、Transformers ≥5.20.1 与 Accelerate；官方给出 BF16、缓存 latent、checkpointing、CPU offload、8-bit optimizer/量化训练等选项，但未确认消费卡最低显存。编辑任务需源图/目标图/指令三元组，并保持配对几何一致；text_render 专门路径不在这两份 trainer 的训练覆盖内。示例模型 ID 与已发布检查点需对照核验；首次本地试验不要照搬 --push_to_hub 上传私有数据。",
        meta: ["Apache-2.0 代码 · 主干脚本", "文本/编辑两种数据契约", "冻结编码器/VAE · 非即装稳定教程"],
        source: "https://github.com/huggingface/diffusers/blob/48cdbaef5ee3d718aaee392b44f2099ae511c4a5/examples/dreambooth/README_bria_fibo2.md",
        playUrl: "https://huggingface.co/briaai/Fibo-2.0-dev/blob/main/README.md",
        playLabel: "基础模型卡 / 权重许可 ↗"
      },
      {
        category: "FPGA / SystemVerilog",
        level: "OCT 23 MAIN · 非正式发行",
        title: "Verilator：用每线程进度字减少并行仿真的同步开销",
        summary: "12:00 合入 043f7aa：每个工作线程拥有独占 cache line 的进度字，生产者用 release store 发布已完成任务位置，消费者用 acquire load 等待；避免为每条依赖更新共享计数器的读改写。与 21 日 $readmemh 功能、昨日 Yosys BTOR2 修复不同，这是多线程 HDL 仿真运行时的优化。",
        why: "适合大设计、多核 CPU 上运行 Verilator 的人；LGPL-3.0 / Artistic-2.0 双许可，Linux/WSL 编译路径成熟，无 GPU 需求。主干同时改动任务调度、生成代码及线程回归相关文件，但不能由同步机制推断所有设计都提速，也没有本期核实的倍数。用同设计/编译器对比单线程与多线程、开启/关闭 trace 的耗时和结果一致性；固定并重建生成模型，别混用旧运行时。没有新增器件、综合、Fmax 或 LUT/BRAM 数据，本次未编译跑分或上板。",
        meta: ["LGPL-3.0 / Artistic-2.0 · 多核 CPU", "减少同步 RMW · 非已证实倍数", "仅仿真运行时 · 无新器件/PPA"],
        source: "https://github.com/verilator/verilator/commit/043f7aa51c5c2297399ea2c374409b5ee7b59aa4"
      },
      {
        category: "具身智能",
        level: "OCT 22 MAIN · 非今日发布",
        title: "WALL-OSS-0.5 原生接入 LeRobot，不等于新机器人开箱即用",
        summary: "昨晚 21:36 合入 65258ac：通过 wall_oss_05 加载 4B VLA、训练与推理，配套 lerobot/wall-oss-0.5 转换权重及处理器。每个动作块只编码一次图像与提示，后续流采样复用前缀。原模型在 5 月已有发布，本期新增的是 LeRobot 集成，区别于昨日流式数据分片修复。",
        why: "Apache-2.0；文档要求 NVIDIA CUDA，最低显存/RAM、量化与特定消费卡速度未给保证。接口使用相机、机器人状态和任务指令；默认 face/right-wrist 图像槽位、26D 规范状态/动作、32 步动作块和 10 步流采样。需按目标机器人映射相机、关节宽度及归一化统计，并微调后评估。代码与转换权重公开，但本次不是新增传感器/低成本硬件/数据集，也未带来新的实体或仿真成功率验证；不把早期原模型的实机宣传移植成这次集成的成绩。先离线检查动作边界，再考虑具备急停的受控实机测试。",
        meta: ["Apache-2.0 · 4B · NVIDIA CUDA", "原模型非今日发布 · 新增原生集成", "需目标任务适配 · 无新增实机成绩"],
        source: "https://github.com/huggingface/lerobot/blob/65258ac2c6ef6d710c3615d56f58e8ca53122591/docs/source/wall_oss_05.mdx",
        playUrl: "https://huggingface.co/lerobot/wall-oss-0.5",
        playLabel: "转换权重与处理器说明 ↗"
      },
      {
        category: "端侧 LLM 推理",
        level: "OCT 23 MAIN · 实验性后端",
        title: "llama.cpp Hexagon：更多算子融合，继续减少端侧中间搬运",
        summary: "12:05 合入 643b0cd：重构融合规则，新增连续 ADD/MUL 等 BINARY_NX、GELU+MUL、SSM_CONV+SILU 等组合，并处理旧 NPU 固件的栈溢出路径。相比 18–19 日的低比特算子与被遮蔽 KV 块跳过，这是新的执行融合层更新，不是重发端侧量化支持。",
        why: "MIT 代码，面向兼容的 Snapdragon/Hexagon 环境，不是所有 Android 手机或任意 NPU 的通用加速。官方固定提交文档提供 v0.8 交叉工具链容器、SDK 和 ADB/目标设备路径；安装成熟度仍偏开发者实验，需要驱动/固件配合。GGUF 模型及量化格式要核对具体后端支持，内存按模型、上下文和运行缓冲计算；未见本次可复用的最低 RAM、功耗或速度对照表。先在同设备、同量化和上下文下比较算子正确性、持续吞吐与温升，不从‘融合’二字推断手机电池更耐用。",
        meta: ["MIT · Snapdragon/Hexagon 限定", "实验性 · SDK/固件/交叉编译门槛", "新融合 ≠ 通用 NPU 或功耗承诺"],
        source: "https://github.com/ggml-org/llama.cpp/commit/643b0cdacb4ca13762a1c833558c890207b54ae2",
        playUrl: "https://github.com/ggml-org/llama.cpp/blob/643b0cdacb4ca13762a1c833558c890207b54ae2/docs/backend/snapdragon/README.md",
        playLabel: "端侧工具链与运行条件 ↗"
      },
      {
        category: "MCP 客户端 / 认证恢复",
        level: "OCT 23 MAIN · 非正式发行",
        title: "OpenCode：别让预取回调和空闲超时打断 MCP 工作",
        summary: "12:37 的 309522f 修复 OAuth 回调无参数请求：预取/重载等杂散访问返回 400，但继续等待真正授权回调；有 state 的错误仍会失败，不是取消 state 校验。此前 12:34 的 e49157b 则关闭 Bun fetch 的底层空闲期限，让长时间静默的远端 MCP 请求不被过早截断。",
        why: "适合使用远端 MCP 的编码 Agent 用户。MIT，本地工具本身不需专门 GPU；模型 API、远程服务和认证仍可能联网/收费，不能因此称整套离线。新增 OAuth 回归测试覆盖无参数 OPTIONS/GET 后继续授权；长期请求仍保留 MCP 执行超时和取消 signal，不是无限等待承诺。主干修复尚不等于所有发行版已有；没有新增 OS 沙箱、审批或回滚保证。建议隔离工作区、最小权限，记录授权与超时错误后再重试，避免把中断直接变成重复执行有副作用的工具调用。",
        meta: ["MIT · MCP 认证/可用性修复", "state 校验仍在 · 有回归用例", "执行超时/取消仍在 · 非权限升级"],
        source: "https://github.com/anomalyco/opencode/commit/309522f0ff1be073d77e646996d62ef002bbe37e",
        playUrl: "https://github.com/anomalyco/opencode/commit/e49157b34c9c2b9475c4510e2e21ef5c15c2401d",
        playLabel: "长请求超时修复原文 ↗"
      },
      {
        category: "浏览器游戏 / 放置经营",
        level: "趣味发现 · 非今日发布",
        title: "Universal Paperclips：先做几个回形针，后面的事先不剧透",
        summary: "起初只有一个制造回形针的按钮，然后你开始调价格、买机器、管理资源。乐趣在于看似朴素的经营界面逐渐冒出新系统；建议先试 10–15 分钟，完整一局会长得多。是经典发现，不是新发布，也不需要把它当 AI 技术演示。",
        why: "给的是作者 decisionproblem.com 官方免费网页版；桌面鼠标点击最合适，官网明确说网页版不是为手机设计。手机版本从官网进入商店，价格另看，不把付费 App 说成免费。未确认整作可复用的开源许可证，按在线作品收录；网页需要联网加载，离线与存档恢复未核验。已确认实际游戏 HTML 入口可达，未试玩或通关。留意浏览器存档/缓存，别在隐私模式里养到一半再关掉。",
        meta: ["建议 10–15 分钟 · 桌面点击", "官方免费网页 · 整作授权未确认", "手机网页非推荐 · 未试玩"],
        source: "https://www.decisionproblem.com/paperclips/",
        sourceLabel: "作者官网 / 平台提示 ↗",
        playUrl: "https://www.decisionproblem.com/paperclips/index2.html",
        playLabel: "进入官方网页版 ↗"
      },
      {
        category: "本地游戏 / 回合制文明经营",
        level: "趣味发现 · 非今日发布",
        title: "Unciv：再按一次下一回合，就去睡觉",
        summary: "探地图、建城市、研究科技、谈外交，把一个小聚落慢慢经营成文明。画面简洁，适合更在意策略和模组的人；初次用小地图试 20–30 分钟即可，不必一口气打完。与昨日的回合制地牢是不同玩法，本次按经典项目发现推荐，不宣称今日有重大更新。",
        why: "免费开源，代码以 MPL-2.0 为主；特定代码及美术素材另有 CC0、CC BY/SA 等条款，不能全部标 MIT。作者仓库提供 Android 与桌面官方发行渠道，Windows/Linux/macOS 按各自安装说明；桌面鼠标/键盘，Android 触控，官方不计划 iOS 版。单人本地玩法可作离线候选，下载、模组与联网多人需要网络；账号/联网需求随渠道与模式，不为试玩代装或授权。本次只核对说明和发行入口，未验证设备兼容性或断网游玩；存档和模组版本请备份。",
        meta: ["建议 20–30 分钟 · 4X 回合制", "MPL-2.0 主代码 · 素材多许可", "Android / 桌面 · 单人离线候选未实测"],
        source: "https://github.com/yairm210/Unciv",
        playUrl: "https://github.com/yairm210/Unciv/releases",
        playLabel: "作者官方下载 / 各平台包 ↗"
      },
      {
        category: "浏览器游戏 / 元素合成",
        level: "趣味发现 · 非今日发布",
        title: "Little Alchemy 2：把两个东西拖一起，看看能蹦出什么",
        summary: "从基础元素开始试组合，一边合成一边扩充你的发现目录。既可以认真猜逻辑，也可以纯靠脑洞乱配；建议先体验 5–10 分钟。推荐的快乐很直接：每多解锁一个意料之外的东西，都会想再试一对。",
        why: "仅提供 Recloak 官方网页，不给第三方套壳站。桌面鼠标拖放；官网也有手机 App 入口，但手机网页与触控体验未验证。基础网页入口可直接打开，额外内容、App 的付费和账号条款以官方为准，不承诺全内容免费。整站源码/素材可复用授权未确认，按在线作品推荐；需联网加载，不能当离线包。HTTP 入口可达，文本抽取为空、需 JavaScript，本次未实际合成或确认存档恢复；浏览器缓存可能被清除。",
        meta: ["建议 5–10 分钟 · 拖放组合", "官方在线作品 · 源码许可未确认", "JS 页面可达 · 未试玩/未验证离线"],
        source: "https://littlealchemy2.com/",
        sourceLabel: "官方网页 ↗",
        playUrl: "https://littlealchemy2.com/",
        playLabel: "去合成新东西 ↗"
      }
    ],
    deepDive: {
      title: "VAE 优化应该单独测：估算值、内存搬运和最终画质是三件事",
      text: "ComfyUI 本次优化把局部计算融合、条带处理和缓冲复用放在一起。可借此学一个更长期有用的习惯：模型参数不变，也能从中间张量和内存访问下手。但源码里的内存估算系数调整不是实测结果，更不是整条生图工作流的收益。建议固定一份 latent、分辨率、batch、dtype 和软件版本，单测 VAE 解码的冷/热耗时、峰值显存，再测完整工作流；比较图像误差与边界区域，不能只看是否避免 OOM。分清支持的 CUDA/ROCm 路径，未命中融合分支的硬件不能借用同一结论。本次只核对实现，未在你的显卡上跑实验；以上是建议步骤，不是已经通过的性能或画质验证。",
      source: "https://github.com/Comfy-Org/ComfyUI/commit/d07dff4565ea9804277fff8cdfa0c817e08c3d44"
    },
    noise: "判断而非事实：‘已有模型接入统一工具链’常被高估为‘随便一台机器人零样本即用’。WALL-OSS-0.5 的模型故事不是今天才发生；这次值得看的是真正可加载的权重布局、处理器、相机/关节契约与训练入口。没有目标机器人数据、动作边界检查和实体测试，就不应把旧演示当新部署成绩。相同原则也适用于端侧算子融合：代码合入不自动证明兼容全部手机、速度翻倍或功耗下降。"
  },
  {
    date: "2026-10-22",
    label: "OCT 22",
    pulse: "今天的信号是把隐含条件变成明确接口：视频的运动速度不再混同播放帧率，检索分块保留上下文，机器人训练显式传递分片身份。研究截止北京时间 10 月 22 日 12:03：5 条技术更新，另附 3 项未推荐过的经典趣味发现，合计 8 项。技术部分约 5 分钟，游戏可选阅读；本地可部署/采用计 5 项技术工具与 1 款本地游戏，不代表都能在普通笔记本低门槛运行。未核实到足够重要的独立超分新发布，不强行凑数；Trending 上的安全审计 skill 最近主干更新在 9 月，本期也不伪装成今日 Agent 新闻。",
    metrics: [
      { value: "8", label: "今日条目" },
      { value: "6", label: "本地可部署" },
      { value: "1", label: "具身进展" },
      { value: "1", label: "FPGA / EDA" }
    ],
    items: [
      {
        category: "视频生成",
        level: "OCT 22 MAIN · 非正式发行",
        title: "LTX-2 的 motion_speed：慢动作是生成条件，不是改播放速度",
        summary: "今早 05:23 合入 Diffusers 7e4383c：新增正数 motion_speed，默认 1；模型位置时间轴按 frame_rate / motion_speed 条件化，文件播放帧率、音频长度仍按 frame_rate。示例在 24fps 下取 0.2，形成 5 倍慢动作的生成条件。相较 19 日的 LTX SDK 解码/内存更新，这次是新的运动控制接口。",
        why: "适合视频创作与可复现的 LoRA 工作流。Diffusers 代码 Apache-2.0；示例的 LTX-2.5 22B Slow-Motion-Control LoRA 有门控许可，先核对模型授权。官方例用 BF16、CPU offload、VAE tiling 和 1920×1088；小尺寸效果较弱，未给出可保证的最低显存或 RAM。建议 CUDA 独立环境固定提交；CPU/MPS/XPU 写入示例不等于本次验证了可用速度。远离 1 的速度需相应训练的适配器，不能给任意基础模型加参数就承诺慢动作。两阶段生成都须传同一速度，否则第二阶段可能抵消效果。",
        meta: ["Apache-2.0 代码 · 主干支持", "22B LoRA 门控 · 最低显存未确认", "两阶段同参 · 非插帧/非简单变速"],
        source: "https://github.com/huggingface/diffusers/commit/7e4383c0a2aeb384f3d3e0003b013a40c9b1e843",
        playUrl: "https://huggingface.co/Lightricks/LTX-2.5-22b-LoRA-Slow-Motion-Control",
        playLabel: "LoRA 模型卡 / 许可 ↗"
      },
      {
        category: "RAG / 上下文分块",
        level: "OCT 22 MAIN · 非正式发行",
        title: "vLLM 把 late chunking 接到在线 embedding 服务",
        summary: "12:00 合入 79d5c93，距本期截止约 3 分钟：先编码完整输入，再对各片段的上下文 token 向量求均值；/v1/embeddings 新增 late_chunking_params，返回分块向量及原文范围。区别于 19 日的 MLA 溢出/显存修复，这是本地 RAG 索引服务的新能力，不是新模型或通用推理提速。",
        why: "适合本地文档检索。Apache-2.0，Linux/WSL 的受支持 vLLM 后端更适合试验；示例用 multilingual-e5-small，具体 CPU/GPU、显存与内存依模型/后端，未公布统一最低值。必须配置 token_embed；普通 embed 服务可能忽略此字段。响应 embedding 是矩阵，是 vLLM 扩展，不可直接假设标准 SDK 兼容。仅支持 float 编码；启用分块时要求完整纯文本、不截断/不填充，仍受模型上下文窗口约束。Unicode 原文范围按码点，JavaScript UTF-16 索引需转换。先在小文档集测召回、成本和范围映射，不宣称一定胜过先切块。",
        meta: ["Apache-2.0 · token_embed 服务", "矩阵响应 · 非标准兼容承诺", "完整文本编码 · 仍受上下文上限约束"],
        source: "https://github.com/vllm-project/vllm/commit/79d5c9379600751b189d6e56a2fce3b3c0ddaae1",
        playUrl: "https://github.com/vllm-project/vllm/blob/79d5c9379600751b189d6e56a2fce3b3c0ddaae1/docs/models/pooling_models/token_embed.md",
        playLabel: "在线检索示例与接口限制 ↗"
      },
      {
        category: "FPGA / 形式验证",
        level: "OCT 22 MAIN · 非正式发行",
        title: "Yosys：只有一个元素的 memory，也要导出合法 BTOR2",
        summary: "今早合入的修复处理 write_btor 的零位宽地址：单元素 memory 的 ceil(log2(1)) 为 0，旧输出可能包含非法 bitvec 0、节点 -1。新实现把地址 sort 至少设为 1 位，并在明确目标位宽时把空操作数扩展为零常量。相较 20 日 GateMate I/O pad 修复，这是形式验证后端的边界正确性更新。",
        why: "适合用 Yosys 接 btor2tools、rIC3 或做 refinement miter 的 HDL 开发者。ISC，CPU 工具链即可，Linux/WSL 易于复现；固定 234206e 或其合并提交。应分别检查 memory -nomap 与 memory_map 后的导出，验证单元素索引 0 和零扩展语义；未给目标位宽的零宽信号会报错，不能任意吞掉。没有新增器件、布局布线、时序或 LUT/BRAM 数据；合法导出不等于设计属性已经证明通过。本次未实际编译求解器或上板。",
        meta: ["ISC · BTOR2 导出正确性", "单元素 memory · 映射前后均涉及", "无新器件/PPA 数据 · 未上板"],
        source: "https://github.com/YosysHQ/yosys/commit/234206e9e110a0fe6aeb079d80b4208e43767b3a"
      },
      {
        category: "机器人学习训练",
        level: "OCT 22 MAIN · 软件层进展",
        title: "LeRobot：别让每张卡都流式读取整份机器人数据",
        summary: "03:26 合入 8a12558：训练器把 dp_rank / dp_world_size 显式交给 streaming dataset，优先于进程环境探测。此前某些 launcher 不导出 RANK，且 DataLoader worker 没有初始化 distributed，会使各 rank 都流式读取全量数据。相较昨日可传起始噪声的评测接口，这是多卡训练数据分片修复。",
        why: "适合训练机器人策略、使用流式大数据集的人。代码 Apache-2.0；模型、数据授权与 CPU/GPU/RAM/显存依任务，没有统一最低门槛。此次附带分片接口和训练器传参测试，但无新机器人、传感器、权重、数据集或实体成功率证据，也不是新的仿真基准结果。先在两 rank 小数据上记录 episode 分配与覆盖率，再复跑训练；直接使用 dataset 的原有回退路径保持不变。修正重复读取不等于已经证明收敛更快或机器人更可靠。",
        meta: ["Apache-2.0 · 数据并行身份显式传递", "有接口测试 · 无新增实机结果", "多卡训练适用 · 不承诺性能倍数"],
        source: "https://github.com/huggingface/lerobot/commit/8a125584153240d7511dddfbda440bbee56b134a"
      },
      {
        category: "Python 工具链",
        level: "OCT 22 RELEASE · 0.13.5",
        title: "uv 0.13.5：安全修复延伸到托管 Python 和 pip",
        summary: "北京时间 09:35 发布（Release 内文日期仍写 21 日）。新增的关键点不是重述昨日 0.13.4：更新托管 CPython 3.11+ 构建中的 pip/ensurepip 证书包，并加强拒绝受影响的中间证书链。另正式包含 #22751，处理 20 日提到的复杂 transitive extras 导出性能与可选依赖正确性问题。",
        why: "适合本地开发与 Agent 的 Python 环境维护。Apache-2.0 / MIT，Windows/macOS/Linux CPU 工具，无显存要求。只更新 uv 不会自动更换旧虚拟环境的解释器或 pip；按官方说明评估 uv python upgrade，固定旧 patch 的环境另行处理，已有 venv 的 pip 也须单独更新。新版停止发布 EOL Python 3.9/3.10 的 uv Docker 镜像，应规划迁移而非关闭 TLS 验证。先备份环境配置并跑依赖导出/安装回归；本次仅推荐和核验，没有升级你电脑的软件。",
        meta: ["正式 Release · 09:35 北京时间", "旧 venv 不会自动修复", "extras 修复已进入发行 · 新增进展"],
        source: "https://github.com/astral-sh/uv/releases/tag/0.13.5"
      },
      {
        category: "浏览器游戏 / 工厂流水线",
        level: "趣味发现 · 非今日发布",
        title: "shapez：切圆、染色、叠形状，造一条停不下来的流水线",
        summary: "从传送带把简单形状送到中心开始，慢慢加入切割、旋转、染色与堆叠。好玩在于一开始只是满足一个订单，后来忍不住想把所有生产线整理得更漂亮；建议先留 15–30 分钟。这是初代 shapez 的经典发现，不是 shapez 2 新发布。",
        why: "官方 shapez.io 提供免费在线 Demo，完整商店版收费，不把 Demo 当完整版；优先桌面鼠标和键盘，手机体验未核验。初代仓库 GPL-3.0，已不再活跃维护，开发重心转向续作。浏览器入口需联网加载；自行构建/离线和新版浏览器兼容性未测试。只核对官网 200 与仓库说明，文本抓取停在 Downloading Game，不能声称已进入游戏。长期工厂注意导出存档备份，清缓存可能丢进度。",
        meta: ["建议 15–30 分钟 · 桌面鼠标/键盘", "初代 GPL-3.0 · 免费 Demo / 付费完整版", "加载页可达 · 未实际试玩"],
        source: "https://github.com/tobspr-games/shapez.io",
        playUrl: "https://shapez.io/",
        playLabel: "打开官方 Demo ↗"
      },
      {
        category: "本地游戏 / 回合制地牢",
        level: "趣味发现 · 非今日发布",
        title: "Shattered Pixel Dungeon：每走一步，地牢才跟着走一步",
        summary: "随机地牢里捡装备、辨认药水、管理食物，再为一次贪心开门付出代价。回合制不用拼手速，适合电脑或手机慢慢琢磨，但死亡往往意味着重新开始；建议第一局试 15–20 分钟。当前核验的 v4.0.2 发布于 10 月 7 日，不算今日热点。",
        why: "GPL-3.0，官方 GitHub Release 提供免费 Android APK 和 Windows/Linux/macOS 构建；商店渠道含付费发行及支持选项，iOS 经 App Store，以当地价格为准。官方说明 Android 5.0+，桌面需 OpenGL 2.0+；Android 触控、桌面鼠标/键盘。下载后属于本地单人玩法，不以在线账号为核心，但商店下载/更新或支持功能可能联网；本次未安装或验证断网运行。只给作者发行页，不代装 APK、不索取账号，存档迁移先备份。",
        meta: ["建议 15–20 分钟 · 回合制/永久死亡", "GPL-3.0 · 官方免费构建", "Android / 桌面 · 未安装试玩"],
        source: "https://github.com/00-Evan/shattered-pixel-dungeon",
        playUrl: "https://github.com/00-Evan/shattered-pixel-dungeon/releases/tag/v4.0.2",
        playLabel: "作者官方下载 / 平台说明 ↗"
      },
      {
        category: "互动音乐 / 声画即兴",
        level: "趣味发现 · 非今日发布",
        title: "Patatap：把键盘当成会画画的打击垫",
        summary: "按字母键或触碰屏幕，让声音和几何动画一起冒出来；无需先学编曲，也没有输赢目标，随手敲出一小段节奏就够快乐。和 20 日的 Song Maker 网格编曲不同，它更像即时声画玩具；建议体验 2–5 分钟。",
        why: "官网可达，网页基础入口免费，未见强制注册；桌面键盘和移动触控是官方描述的交互方式，本次没有实测各设备。需联网加载素材，离线、音频延迟与手机浏览器表现未核验。使用开源 Two.js 不等于整站音频/素材都开放授权：当前整站源码许可未确认，按在线作品推荐。官方明确警告有闪烁画面，对闪光敏感者请跳过；先调低音量。未实际试玩或录制声音。",
        meta: ["建议 2–5 分钟 · 键盘/触控", "免费在线作品 · 整站授权未确认", "闪烁画面警告 · 未试玩"],
        source: "https://patatap.com/",
        sourceLabel: "作者官网 / 功能与提示 ↗",
        playUrl: "https://patatap.com/",
        playLabel: "打开声画打击垫 ↗"
      }
    ],
    deepDive: {
      title: "一个元素的数组，为什么值得修形式验证工具？",
      text: "数学上给 N 个元素编码需要 ceil(log2(N)) 位；N=1 时得 0。但 BTOR2 要求正位宽 sort，不能直接把 HDL 的空地址搬进文件。Yosys 这次不是给逻辑随意加状态：导出用至少一位地址，实际端口仍只访问索引 0；有明确目标宽度的空值用零常量表达，没有目标就拒绝输出。长期价值在于工具之间的语义契约：设计很小也可能碰到表示法的边界。建议用一元素数组延迟参考模型，分别导出保留 memory 和映射后的版本，再用解析器检查格式、求解器检查预期属性，并加上多元素对照。解析成功、属性成立、FPGA 能综合和板上时序达标是四件不同的事。本次阅读了补丁，没有代替你跑这些验证；这是建议的复现步骤，不是已通过的实验结果。",
      source: "https://github.com/YosysHQ/yosys/commit/234206e9e110a0fe6aeb079d80b4208e43767b3a"
    },
    noise: "判断而非事实：‘兼容 /v1/embeddings’容易被误解成任何现成客户端都能无缝接入。vLLM 的 late chunking 返回矩阵和范围元数据，是扩展协议；分块也不突破模型的上下文窗口，未必提升每个数据集的检索质量。先测接口、中文/emoji 范围映射、召回率和资源占用，比只看演示更有意义。榜单同样只当线索：今天热度高的 Cloudflare 审计 skill 最近提交在 9 月，未找到新发布就不塞进当日技术信号。"
  },
  {
    date: "2026-10-21",
    label: "OCT 21",
    pulse: "今天最值得追的是视觉模型的可控编辑与低显存落地，而不是再多一张排行榜。研究截止北京时间 10 月 21 日 10:28：6 条技术信号，另附 3 个不与昨日重复的经典趣味发现；uv 的证书信任修复建议优先处理。先看技术约 5 分钟，游戏按兴趣加餐。6 项计入本地部署/采用，包括需模型与算力的机器人离线评测工具；3 个在线游戏不冒充离线安装包。本期没有核实到值得单列的超分新发布，也不以普通依赖更新凑 Agent 新闻。",
    metrics: [
      { value: "9", label: "今日条目" },
      { value: "6", label: "本地可部署" },
      { value: "1", label: "具身进展" },
      { value: "1", label: "FPGA / EDA" }
    ],
    items: [
      {
        category: "图像生成 / 工作流",
        level: "OCT 21 MAIN · 非正式发行",
        title: "Fibo 2.0 接入 ComfyUI：生成与编辑共用一个模型",
        summary: "今早 08:00 合入的 87ed5a0 新增 Fibo 2.0 模型、文本编码器与节点支持；这是相较昨日 MOSS 条件控制的新增模型接入，不是重发 0.42。Fibo 2.0 为约 8B 统一生成/编辑模型，Dev 是完整基础版，Edit Turbo 面向少步编辑；Diffusers 的对应管线也已于昨晚合入。",
        why: "适合图像编辑工作流与微调研究。ComfyUI 代码 GPL-3.0；权重需在 Hugging Face 登录接受门控条款，模型卡标示 bria-fibo / CC BY-NC 4.0，商业使用另需协议，不能称为无条件商用开源。CUDA/PyTorch 是当前代码示例路径；未见可据此保证的消费卡最低显存、量化方案或手机支持。先隔离安装 main，核对节点、编码器与权重版本；不要把主干合入当稳定版已发布。",
        meta: ["ComfyUI 主干 · 08:00 北京时间", "Dev / Edit Turbo · 门控权重", "非商业许可 · 最低显存未确认"],
        source: "https://github.com/Comfy-Org/ComfyUI/commit/87ed5a066d9c4660ef42100fd01a888da6994856",
        playUrl: "https://huggingface.co/briaai/Fibo-2.0-dev/blob/main/README.md",
        playLabel: "模型卡 / 权重许可 ↗"
      },
      {
        category: "扩散模型工具链",
        level: "OCT 20 UPDATE · 非今日发布",
        title: "DiffSynth 的 MOSS 路线：低比特、训练与 offload 编译一起补齐",
        summary: "20 日新增 MOSS-Image Base/SFT 推理和训练支持，并提供 EntroPack 预量化包；同日晚 b34c837 修复 CPU offload 与编译配合。与昨日 ComfyUI 的颜色/深度条件节点不同，这次关注显存管理和训练链路。项目宣称 3.5-bit 方案最低可在 4GB 显存运行，但这不是本次实测或所有配置的最低值。",
        why: "适合想在消费级 NVIDIA GPU 试 MOSS 或 LoRA 的人。代码 Apache-2.0，模型/量化包授权须分别核对。低显存示例用 CUDA、磁盘卸载、浮点 VAE；默认实际选择 INT8 GEMM 的 6-bit 包，并非 3.5-bit，不能原样运行就承诺 4GB。内存、磁盘与吞吐仍受卸载影响，未给出统一 RAM 下限或同条件速度。优先 Linux/WSL 的独立 Python 环境，固定提交与量化配置，比较显存峰值、耗时及中文文字质量。",
        meta: ["Apache-2.0 代码 · CUDA 示例", "4GB 为项目方特定配置宣称", "默认示例 6-bit ≠ 3.5-bit"],
        source: "https://github.com/modelscope/DiffSynth-Studio/blob/b34c83793f783b8bf0c7e82142e06dda01f98d27/docs/en/Model_Details/MOSS-Image.md",
        playUrl: "https://github.com/modelscope/DiffSynth-Studio/blob/b34c83793f783b8bf0c7e82142e06dda01f98d27/examples/moss_image/model_inference_low_vram/MOSS-Image-EntroPack.py",
        playLabel: "低显存配置原例 ↗"
      },
      {
        category: "本地语音 / 流式转写",
        level: "OCT 21 MAIN · 非正式发行",
        title: "llama.cpp 新增实时转写 WebSocket，不是所有模型自动能听写",
        summary: "06:04 合入 1242be6：新增 /v1/realtime 流式语音转写端点，提供文本增量与完成事件。区别于昨日 llamaconnect 的远程连接层，这是服务端音频处理能力；只适用于带流式音频编码器的模型，不是普通文字 GGUF 的通用升级。",
        why: "适合做本地字幕、语音笔记和端侧客户端。MIT 代码；模型许可、量化、CPU/GPU、内存/显存依具体检查点，不能给出统一门槛。输入是 PCM16 单声道，采样率要读取 session.created；clear 为兼容接口，已送入模型的音频不能撤回，断句提交还可能有延迟字词归入下一项。API key 验证在 WebSocket 升级前执行，但并不替代 TLS、网络隔离和音频隐私控制。先用本机录音测试延迟、清空和断连，不直接暴露公网。",
        meta: ["MIT · 流式音频模型限定", "PCM16 mono · 采样率由会话告知", "clear 不撤回已处理音频"],
        source: "https://github.com/ggml-org/llama.cpp/commit/1242be66f65d5d8a3d996ba56d6de106ced98cf6"
      },
      {
        category: "FPGA / SystemVerilog",
        level: "OCT 21 MAIN · 非正式发行",
        title: "Verilator 补 $readmemh 动态数组/关联数组支持",
        summary: "07:00 合入 8b8b32a，新增动态数组读取回归测试并更新关联数组处理。对用十六进制文件装载参考数据的 SystemVerilog testbench 很实用；相较前两天的数组方向与 signed dtype 修正，这是新的文件 I/O 覆盖。",
        why: "适合 HDL 仿真与验证，不是 FPGA 器件支持或综合加速新闻。CPU 上编译运行，Linux/WSL 是方便的复现路径，无 GPU 需求；工具采用 LGPL-3.0 / Artistic-2.0 双许可。新增测试先 new[N] 分配动态数组，覆盖起始地址、窄位宽、宽位宽与写回；不要假设读文件会自动增长数组。建议固定提交跑 t_sys_readmem_dyn，再替换自己的测试数据。没有新的 LUT/BRAM、Fmax 或板卡实测，不能把仿真支持写成硬件性能提升。",
        meta: ["LGPL-3.0 / Artistic-2.0", "仅仿真能力 · 非综合/PPA", "动态数组先分配 · 有回归用例"],
        source: "https://github.com/verilator/verilator/commit/8b8b32a80f8ec198474c5da126ab2d09a586fabe"
      },
      {
        category: "Python 工具链",
        level: "OCT 21 ADVISORY · 安全优先",
        title: "uv <0.13.4：检查内置证书信任，别用关 TLS 验证绕过",
        summary: "官方高危公告 GHSA-hq85-5cpj-mr62 于今早 00:48 发布：emSign ECC Root CA – G3 下中间证书密钥被视为已泄露，旧版默认内置 CA 信任可能导致被冒充的服务器通过验证。0.13.4 移除该根；版本在昨日 23:24 发布，明确是非今日 Release。",
        why: "使用 uv 下载 Python、依赖或运行 Agent 工具环境的人应优先评估升级至 0.13.4 或以上的已修复版本。跨平台 CPU，Apache-2.0 / MIT，不涉及显存。若使用系统或自定义 CA，还必须确认相应信任库也不再信任受影响链；换成系统证书并非自动安全。不要禁用证书校验。新增点是供应链信任修复，和昨日 0.13.3 extras 导出性能回退不同，本条不声称修好了导出正确性问题。本次仅核验公告，没有改动你的 Python 环境。",
        meta: ["HIGH · <0.13.4 受影响", "修复版昨晚发布 · 公告今早发布", "系统/自定义 CA 也须核对"],
        source: "https://github.com/astral-sh/uv/security/advisories/GHSA-hq85-5cpj-mr62",
        playUrl: "https://github.com/astral-sh/uv/releases/tag/0.13.4",
        playLabel: "修复版 Release ↗"
      },
      {
        category: "机器人学习评测",
        level: "OCT 20 MAIN · 非今日发布",
        title: "LeRobot 可传入起始噪声：让策略导出前后的比较更公平",
        summary: "昨晚 22:32 合入 afbf3f1，为多类扩散/流匹配策略统一 keyword-only noise 输入，修正部分接受却忽略输入的路径，并处理原地修改输入的问题。和昨日 G1-23 的实体机器人接口进展不同，这次是评测与推理接口变化：用相同初始扰动比较 eager、编译或导出策略。",
        why: "适合策略部署和离线回放；代码 Apache-2.0，模型权重、数据、GPU/显存依策略另选。此次没有新机器人平台、传感器、开放数据或新增实体成功率证据，算作软件层具身进展，不能推导硬件成本降低。DDPM 每步还会采样噪声，只固定初始 noise 不保证逐位复现；还需固定观察、随机源与后端。新增接口回归也不等于全部策略已通过真实机器人对齐验证，先做离线误差检查再上机。",
        meta: ["Apache-2.0 · 主干接口变化", "软件评测 · 无新增实体实验", "初始噪声固定 ≠ DDPM 全程确定"],
        source: "https://github.com/huggingface/lerobot/commit/afbf3f14a13bdad3e5990e2bed629c6539605658"
      },
      {
        category: "生态沙盒 / 水族模拟",
        level: "趣味发现 · 非今日发布",
        title: "Orb Farm：养一罐会自己折腾的小生态",
        summary: "往小小的水族罐里放材料、藻类和水蚤，看它们繁殖、吃东西，再观察环境怎么变化。没有宏大任务，试着让这罐生命保持平衡就足够上头；建议先拨 10–15 分钟。是本次新发现的经典项目，不是今天的新发布。",
        why: "免费浏览器入口，基础玩法无需注册；桌面鼠标最稳妥，手机触控表现未实测。作者公开 Rust/WASM 与网页代码，MIT；自行构建需要开发环境，不等于官网可保证断网运行。存档使用浏览器 localStorage，清缓存/隐私模式可能丢失，重要布置别只留在临时浏览器。本次核对官网 HTTP 可达、源码与存档实现，未实际试玩或验证生态平衡。",
        meta: ["建议 10–15 分钟 · 鼠标", "MIT · Rust/WASM", "在线免费 · 离线未核验"],
        source: "https://github.com/MaxBittker/orb.farm",
        playUrl: "https://orb.farm/",
        playLabel: "打开生态罐 ↗"
      },
      {
        category: "物理沙盒 / 轨道绘制",
        level: "趣味发现 · 非今日发布",
        title: "Line Rider：画一条线，看雪橇能不能活着滑过去",
        summary: "自己画坡、弯道和跳台，再播放雪橇运动；摔倒就改线，成功后继续把轨道弄得更离谱。随手画两分钟也有反馈，认真做可以发展成整段音乐轨道；建议首轮 5–15 分钟。",
        why: "只给 linerider.com 官方免费网页版入口；桌面鼠标/触控板绘制，手机端手感未验证。页面当前需要 JavaScript，文本抓取只得到 Loading，本次未实际试玩、未确认离线或账号功能。没有确认到当前官网完整源码及可复用许可证，按授权未确认的在线作品推荐，不标开源；手机商店版可能另有费用，以官方渠道为准。作品最好主动导出备份，不依赖浏览器缓存。",
        meta: ["建议 5–15 分钟 · 桌面绘图", "官网免费网页版 · 授权未确认", "JS 加载页可达 · 未试玩"],
        source: "https://www.linerider.com/",
        sourceLabel: "官方介绍与入口 ↗",
        playUrl: "https://www.linerider.com/",
        playLabel: "去画雪橇轨道 ↗"
      },
      {
        category: "浏览器游戏 / 反重力竞速",
        level: "趣味发现 · 非今日发布",
        title: "HexGL：几分钟一局的未来飞船冲线",
        summary: "沿悬空赛道驾驶反重力飞船，找加速带、贴弯、再挑战自己的圈速。不需要先学建造或配队，适合脑子想休息时来一局；建议 3–8 分钟。与昨天的本地卡丁车不同，这是老派 WebGL 浏览器竞速。",
        why: "官方游戏页可达，免费浏览器入口，无需为体验安装软件；优先桌面键盘方向键，需 WebGL，手机控制与现代浏览器兼容性未实测。代码和资源默认 MIT，单文件另有声明时优先遵从；开发处于 hiatus，官方排行榜已关闭，别期待现代联机服务。仓库可供本地自托管，但没有在此搭建或验证离线，不能把旧 appcache 当可用保证。本次仅核对官方说明、仓库和入口，未实测帧率或完成比赛。",
        meta: ["建议 3–8 分钟 · 键盘/WebGL", "MIT 默认许可 · 项目暂停活跃开发", "免费在线 · 排行榜已关闭"],
        source: "https://github.com/BKcore/HexGL",
        playUrl: "https://hexgl.bkcore.com/play/",
        playLabel: "进入反重力赛道 ↗"
      }
    ],
    deepDive: {
      title: "把图像提示词变成可版本化的场景说明，而不是继续堆形容词",
      text: "今日深挖 Fibo 2.0 背后的 VGL 工程思路。它把对象、背景、照明、相机与文字拆成带类型的 JSON，编辑时比较字段变化，更适合记录实验和做批量控制；这不意味着没有随机性或绝对保留所有像素。Bria 的 bria-vgl 包提供生成、描述、修改场景与带遮罩编辑的接口，代码 MIT，但默认调用 Gemini，也可配置 Vertex/Bedrock：开源提示词工具并不等于整条流程离线，API 成本与参考图隐私仍要计算。建议下一步先人工保存一份小 JSON，只改光线或一个对象，固定图片、噪声和软件版本，比较主体漂移与耗时；再决定是否接在线 LLM。自建本地 provider 的效果和兼容性须另测，不能由可填写模型 ID 推断已验证。多图数量限制也要按具体层核对：VGL 包例子最多 4 张，Diffusers Fibo2 管线文档最多 5 张，两者不能混写。模型权重非商业限制仍独立于工具代码。",
      source: "https://github.com/Bria-AI/vgl/blob/5eeecc20531068b80166bc7545a04c3810daf242/README.md"
    },
    noise: "判断而非事实：‘4 步’或‘4GB’容易被当作人人可实时使用的结论。步数不包含文本编码、加载、VAE 与卸载开销，低比特也可能改变文字和细节质量；MOSS 示例默认 6-bit，不能拿它直接证明 3.5-bit 的 4GB 宣称。Fibo 的少步版针对编辑，也不是全部任务都同样快。更有价值的下一步是记录同分辨率、同提示词下的峰值显存、首张/热启动耗时与失败样本。趣味加餐则没有性能背书：官网返回 200 不等于已试玩成功，三项均明确保留验证边界。"
  },
  {
    date: "2026-10-20",
    label: "OCT 20",
    pulse: "今天的技术信号聚焦接口契约：图像参考尺寸、机器人关节槽位、FPGA 顶层 I/O 与依赖导出的正确性。本期技术研究截止北京时间 10 月 20 日 10:07，原 7 条保留；另扩充 12 项可选阅读的经典趣味发现，合计 19 项。趣味项均非今日发布：解谜、沙盒、互动音乐、因果涂鸦、运输经营和竞速都可以按分类挑着玩。10 项计入本地部署/采用（原 6 项技术工具与 4 款本地游戏），在线网页不冒充离线版，G1 仍需实体硬件。已核对官方介绍与入口，未实际安装试玩或通关。",
    metrics: [
      { value: "19", label: "今日条目" },
      { value: "10", label: "本地可部署" },
      { value: "1", label: "具身进展" },
      { value: "1", label: "FPGA / EDA" }
    ],
    items: [
      {
        category: "图像生成 / 条件控制",
        level: "OCT 20 MAIN BRANCH · 实验节点",
        title: "ComfyUI：MOSS-Image 新增区域色块与深度条件接入",
        summary: "相较昨日 0.42.0 的基础模型支持，主分支新增 MOSSImageControl，并适配经 LoRA loader 加载的控制 adapter。色块只表示区域 ID，不是目标调色板；深度图近处为白，可调强度与生效采样区间。该提交在 0.42.0 之后，不能只安装该 tag 就期待已有。",
        why: "适合本地布局、空间结构与文字海报实验。GPL-3.0 代码；还需兼容 MOSS 模型、VAE 和控制权重，adapter 许可/可获取性要另核对，本次不宣称权重同步开放。Windows/Linux/macOS 按 PyTorch 后端配置，未提供统一 RAM/VRAM 下限或量化性能表。节点标记 experimental；控制图应与目标尺寸对应，先固定 seed 比较无控制、单图和双图输入，并记录显存与结构偏差，不能以接口存在代替画质评测。",
        meta: ["GPL-3.0（代码）", "区域 ID / 深度 · 需兼容 adapter", "主分支 · experimental · 非 0.42.0"],
        source: "https://github.com/Comfy-Org/ComfyUI/commit/e3bee7ffcb7d6547ed0bcd15221792f3b8646b17"
      },
      {
        category: "扩散模型工具链",
        level: "OCT 19 MAIN BRANCH · 非今日发布",
        title: "Diffusers：FLUX.3 单图保留完整构图，多参考图另走尺寸规则",
        summary: "与 17 日 prompt 扩写块不同，这次对齐 BFL 参考图预处理：单图缩到填充画布约 4MP 以内、边长不超过 4096，镜像补至 16 像素网格，默认输出再裁回预处理参考范围；多图则各自约 1MP 并裁到网格，默认尺寸跟随首图，显式宽高可覆盖。",
        why: "适合编辑、细字保留和不同实现间的回归比较。Apache-2.0 代码，FLUX 权重按相应授权；Python/PyTorch，显存取决于实际画布、参考图数量及驻留组件，没有新增消费卡最低配置。超大输入仍会缩小，并非无损恢复原始大图；默认画布较大也可能增加显存。固定提交，用非 16 倍数、窄长和多参考样例检查边缘、尺寸与峰值内存，保存预处理参数，不把构图差异误判成模型升级。",
        meta: ["Apache-2.0（代码）", "单参考 padding / 多参考 crop", "主分支 · 尺寸变化需重测显存"],
        source: "https://github.com/huggingface/diffusers/commit/4df4a5b35748bab1d967c0ff49ad1a144d094322"
      },
      {
        category: "FPGA / 综合工具链",
        level: "OCT 19 MERGED · 非今日发布",
        title: "Yosys：GateMate 保留层级时，只给顶层端口插入 I/O pad",
        summary: "synth_gatemate 将 iopadmap 限定到顶层，避免 keep_hierarchy 或 -noflatten 下给子模块边界错误加 pad；新增两套层级测试，检查子模块仍在、子模块无 I/O buffer、顶层 buffer 数量正确。相较 17 日 FSM undef 转移修复，这是器件综合流程的新修复。",
        why: "适合 Cologne Chip GateMate 的层级 RTL 和模块化综合用户。ISC；Linux/WSL 普通 CPU 源码构建，无显存要求。先跑 tests/arch/gatemate 的 keep_hierarchy/noflatten 测试，再对比自有设计网表的层级、pad 数量并继续布局布线。这里没有新增器件型号，也未报告 LUT/FF、时序或板上 Fmax 改善；综合测试通过不等于任意保层级设计已能完成后端流程。",
        meta: ["ISC", "GateMate · keep_hierarchy / -noflatten", "已合入 · 无新资源 / Fmax 数据"],
        source: "https://github.com/YosysHQ/yosys/commit/344b62966928ca397c1ec79113b7576864a86dc2"
      },
      {
        category: "机器人驱动 / 遥操作",
        level: "OCT 20 MAIN BRANCH · G1-23",
        title: "LeRobot：G1-23 保留稀疏 DDS 槽位，报告有限条件实机验证",
        summary: "新增显式 g1_23/g1_29 embodiment，默认仍为 29；23 个关节保持原 29 槽 DDS 索引，清空不存在关节的命令并保留完整反馈。相较 17 日串口舵机总线，这是 Unitree 人形平台接入；允许 GR00T/Holosoma locomotion，拒绝 G1-23 的 SONIC、重力补偿和尚无原生模型的 MuJoCo 仿真。",
        why: "适合已有 G1-23 与安全场地的团队。Apache-2.0 接入代码，控制策略/权重另核对；需 Unitree SDK、关节反馈/遥控器与机器人计算环境，摄像头用于视觉任务但不能据此推断本次测试用了 VLA。作者报告 75 项聚焦测试，并在吊挂/监护/急停条件下，用 Holosoma 验证零输入、小幅单轴命令、闲置槽和断连；不是自由行走、抓取成功率或独立复现。未新增数据集/策略权重，也未给整机成本或通用显存下限，不是低成本入门方案。",
        meta: ["Apache-2.0（接入代码）", "G1-23 · 29 槽传输 / 23 活跃关节", "作者有限实机测试 · 非 G1-23 仿真"],
        source: "https://github.com/huggingface/lerobot/commit/3991580a5673f5f0219a4e8835a5f973eeccf9a7"
      },
      {
        category: "本地 LLM 服务 / 远程访问",
        level: "OCT 20 MAIN BRANCH · experimental",
        title: "llama.cpp：可选 llama-connect 让手机浏览器访问家中推理服务",
        summary: "llama-server 新增 --connect，经独立 llama-connect 子进程提供 WebRTC 访问及分享码；程序退出会关闭管道并尝试终止隧道进程。相较昨日 Hexagon 注意力内核，这是访问本地服务的入口变化：手机是远端客户端，不是模型搬到手机执行。",
        why: "适合跨网络访问自有推理机的实验。两项目 MIT；需含子进程支持的新版 llama-server 与独立二进制，或配置 LLAMA_CONNECT 构建获取。模型可沿原 CPU/GPU 后端运行，RAM/VRAM 与 GGUF/KV 配置有关，无新增硬件下限。源码明确标记实验性并警告持码者可使用服务；不要公开分享码、日志或 props，也别把 P2P 等同无外部网络依赖或安全审计完成。先在非敏感环境检查鉴权、断连/重启和进程清理，不为体验而关闭防火墙或暴露未保护端口。",
        meta: ["MIT · 独立 llama-connect 二进制", "WebRTC · 手机为客户端", "实验性远程入口 · 分享码属敏感信息"],
        source: "https://github.com/ggml-org/llama.cpp/commit/7adf160c411e7a55d9ee75b5d41deb497969dac4"
      },
      {
        category: "Python 工具链",
        level: "OCT 20 RELEASE · 0.13.3",
        title: "uv 0.13.3：导出性能热修复有代价，可选依赖正确性仍需核验",
        summary: "北京时间 09:15 发布。0.13.3 包含 #22750 的回退以缓解 extras 导出严重变慢；维护者在同一 frozen lock 上报告原改动超过 60 秒、回退后 0.25 秒，但明确承认重新引入‘不兼容环境路径仍激活可选依赖’问题。它不是 18 日决策图优化的简单重复。",
        why: "适合大型 Python/AI 环境及导出 requirements 的 CI。Apache-2.0/MIT，Windows/macOS/Linux CPU 二进制，无 GPU 要求；量化不适用，RAM 随依赖图变化。该数字仅是作者用例，不是通用加速倍率。发布标签已核对包含回退；兼顾性能与正确性的 #22751 在本次截止仍未合入。若升级，固定原 lock 与 extras/平台矩阵，比较导出包集合、安装行为和耗时，不把‘恢复速度’写成‘语义已完全修复’。",
        meta: ["Apache-2.0 / MIT", "正式 0.13.3 · 临时回退", "导出正确性有已知取舍 · 后续修复未合入"],
        source: "https://github.com/astral-sh/uv/pull/22750"
      },
      {
        category: "开发环境",
        level: "OCT 19 RELEASE · 非今日发布",
        title: "mise 2026.10.15：默认 24 小时冷却覆盖所有后端，补 Windows 安装器",
        summary: "版本于 19 日发布，不能按 tag 中的 10.15 回填日期。相较 18 日只读 config explain，新版将默认 minimum_release_age 应用于全部后端，补更多日期来源，并在安装未能确定日期的版本时告警；同时发行无管理员权限要求的 PowerShell 安装器。",
        why: "适合管理 Python/Node/CLI 与编码 Agent 工具版本。MIT、跨平台 CPU；新安装器需 PowerShell 5.1+，校验下载的 SHA256，默认选至少 24 小时前的发行。冷却不是恶意包检测：未知日期仍可能放行，精确指定版本也不等于经过隔离验证。新版本列表来源/缓存行为可能影响代理和离线 CI；先对照固定版本、过新版本、缺日期和私有 registry，检查警告与 lock，不为消除报错直接全局取消冷却。",
        meta: ["MIT · 正式 Release", "全后端冷却 · 未知日期仍可能放行", "Windows PowerShell 5.1+ · 无需管理员"],
        source: "https://github.com/jdx/mise/releases/tag/v2026.10.15"
      },
      {
        category: "电路解谜 / 数字逻辑",
        level: "趣味发现 · 非今日发布",
        title: "NandGame：从接线小谜题，一关关拼出计算机",
        summary: "从最基本的元件和 NAND 逻辑开始，每关完成的组件又成为下一关的积木。最适合你 FPGA/VHDL 兴趣的轻松入口：先玩 15 分钟，再试着把解出的电路写成 HDL。本次是经典项目发现，不是新版本新闻。",
        why: "浏览器在线玩，建议电脑鼠标/键盘，免本地安装；未确认官方离线包、源码开放与授权，不把网页能访问当成开源。它是逻辑解谜，不替代 HDL 仿真、时序分析或板上验证。官网已核对，但未实际通关或验证手机体验；长时间进度请留意站点自己的保存方式，别先清理浏览器数据。",
        meta: ["浏览器 · 电路 / 接线解谜", "建议先体验 15 分钟", "经典发现 · 开源授权未确认"],
        source: "https://nandgame.com/",
        sourceLabel: "在线玩 / 官方网站 ↗"
      },
      {
        category: "物理沙盒 / 元胞自动机",
        level: "趣味发现 · 非今日发布",
        title: "Sandspiel：随手画沙和水，看像素世界自己演化",
        summary: "不追求通关，直接把材料画到画布里，看粒子和流体相互作用；适合休息时玩 3–5 分钟。它用 Rust/WASM、WebGL 和 JavaScript 实现，也能顺手研究元胞自动机与 GPU 画面表现。经典项目，非今日首发。",
        why: "优先打开官方网页体验，无需下载来路不明的程序。源码 MIT；自行构建要 Rust/wasm-pack 与 Node/npm，比在线玩门槛高，分享/社区功能不能据此认定离线可用。需要浏览器相应图形支持，未做手机或低端设备性能测试，也没有统一 RAM/VRAM 最低值。它是创意沙盒而非精确工程物理模拟；本次核对官方介绍和源码，未实际试玩。",
        meta: ["MIT · Rust / WASM / WebGL", "在线沙盒 · 建议 3–5 分钟", "经典发现 · 自建需开发工具链"],
        source: "https://github.com/MaxBittker/sandspiel",
        playUrl: "https://sandspiel.club/",
        playLabel: "在线玩 ↗"
      },
      {
        category: "本地游戏 / 工厂塔防",
        level: "趣味发现 · 非今日发布",
        title: "Mindustry：让传送带、生产线和炮塔形成闭环",
        summary: "搭矿物加工和弹药供给链，同时抵挡敌人；有地图编辑器，也支持联机。推荐给喜欢自动化、资源调度与系统搭建的人，先用半小时做一套不会断料的小基地。它比前两项更像完整游戏，不是几分钟就能看完的网页玩具。",
        why: "官方 itch 页面提供 Windows/macOS/Linux/Android 版本，自定价格下载；Steam 是另一个付费发行渠道，别把商店功能混作所有版本共有。源码 GPL-3.0，使用官方预编译包不必先装开发工具，源码构建则按 README 使用 JDK 17。单机可在本地运行，联机需要网络；大型基地性能随规模变化，不承诺任意手机或集显都流畅。先备份存档再升级或装模组，仅从官方渠道下载；本次未安装试玩。",
        meta: ["GPL-3.0（源码）", "桌面 / Android · 工厂 + 塔防", "官方 itch 自定价格 · 建议半小时"],
        source: "https://github.com/Anuken/Mindustry",
        playUrl: "https://anuke.itch.io/mindustry",
        playLabel: "官方下载 ↗"
      },
      {
        category: "物理沙盒 / 热力与粒子",
        level: "趣味发现 · 非今日发布",
        title: "The Powder Toy：把桌面变成像素材料实验台",
        summary: "堆材料、加热、观察气压和重力，还能画电子元件、搭小机器。比 Sandspiel 更偏细节和折腾，建议先玩 10–20 分钟，挑一个简单装置改改看。",
        why: "免费，代码 GPL-3.0；官方提供 Windows/macOS/Linux/Android 渠道，优先下载成品，不必自行编译。基础沙盒可本地运行，在线分享/存档社区需联网与账号；复杂作品性能另看规模。这是游戏模拟，不用于真实材料、工程或危险实验的结论。",
        meta: ["GPL-3.0 · C++ / SDL", "本地沙盒 · 10–20 分钟", "在线社区需账号 · 非工程仿真"],
        source: "https://github.com/The-Powder-Toy/The-Powder-Toy",
        playUrl: "https://powdertoy.co.uk/Download.html",
        playLabel: "官方下载 ↗"
      },
      {
        category: "互动可视化 / 因果回路",
        level: "趣味发现 · 非今日发布",
        title: "LOOPY：画几个圈和箭头，看你的脑洞自己跑起来",
        summary: "随手画节点、连正负反馈，然后点节点给系统一点扰动。可以做一个‘咖啡—精神—工作量’的胡闹回路，也可以认真画一个生态系统；建议 5–10 分钟，不必写代码。",
        why: "浏览器即用，电脑鼠标更方便；项目主体 CC0/public domain，第三方库按原许可。没有承诺商业系统模拟的准确性，箭头关系是你设定的假设。官网 HTTP 检查通过；源码可镜像，但官方分享链接与自建的离线行为应分开看。",
        meta: ["主体 CC0 · 第三方库另计", "因果涂鸦 / 正负反馈", "浏览器 · 5–10 分钟"],
        source: "https://github.com/ncase/loopy",
        playUrl: "https://ncase.me/loopy/",
        playLabel: "在线玩 ↗"
      },
      {
        category: "互动叙事 / 博弈论",
        level: "趣味发现 · 非今日发布",
        title: "The Evolution of Trust：合作还是背叛，亲手改规则看结果",
        summary: "先与不同性格的对手玩小游戏，再调整重复轮数、收益和犯错概率，看策略怎样演化。不是做题，而是一篇能用鼠标玩的互动故事；原作建议约 30 分钟。",
        why: "免费网页，原作为英语，仓库列出社区中文译本。主体 public domain，音乐/音效含不同 CC 授权，不能把全部素材说成无条件可商用。是简化模型，不是现实人际关系的预测器；浏览器需声音/动画支持，页面已核对，未实际通关。",
        meta: ["主体 public domain · 素材另核对", "合作 / 背叛 / 策略演化", "浏览器 · 约 30 分钟"],
        source: "https://github.com/ncase/trust",
        playUrl: "https://ncase.me/trust/",
        playLabel: "在线玩 ↗"
      },
      {
        category: "创意编程 / 流体涂鸦",
        level: "趣味发现 · 非今日发布",
        title: "WebGL Fluid Simulation：用鼠标搅一团发光彩墨",
        summary: "拖动就产生彩色流体与涡旋，没有分数和输赢，纯粹看颜色卷起来。最适合只想摸鱼 2–5 分钟，也能作为图形效果与交互灵感库。",
        why: "代码 MIT，作者仓库直接链接官方演示；电脑鼠标或支持相应功能的触屏浏览器可尝试。依赖 WebGL/GPU，若设备发热、掉帧可降低效果或退出，未提供统一显存要求。视觉模拟不是真实流体计算，浏览器加载成功不等于任意手机都流畅。",
        meta: ["MIT · WebGL", "鼠标 / 触屏涂鸦", "在线演示 · 2–5 分钟"],
        source: "https://github.com/PavelDoGreat/WebGL-Fluid-Simulation",
        playUrl: "https://paveldogreat.github.io/WebGL-Fluid-Simulation/",
        playLabel: "在线玩 ↗"
      },
      {
        category: "互动音乐 / 网格编曲",
        level: "趣味发现 · 非今日发布",
        title: "Song Maker：不会乐理，也能点格子做一段小曲",
        summary: "在彩色网格里点出旋律和节奏，改速度、换音色，再把作品分享给朋友。Chrome Music Lab 的轻量实验，建议用 5–10 分钟做一个循环；想更随意也可逛同站其他音乐玩具。",
        why: "官方说明无需账号，浏览器即可开始；初次发声可能需手动点击，耳机或音箱更合适。官网及 Song Maker 入口返回正常，未实际试听；完整成品/素材授权未逐项确认，不把所用开放 Web 技术等同整站 MIT，也不承诺分享服务离线可用。",
        meta: ["浏览器 · 无需账号（官方说明）", "网格旋律 / 节奏 · 5–10 分钟", "分享功能需联网 · 成品授权未确认"],
        source: "https://musiclab.chromeexperiments.com/",
        sourceLabel: "项目官网 / 说明 ↗",
        playUrl: "https://musiclab.chromeexperiments.com/Song-Maker/",
        playLabel: "在线做首歌 ↗"
      },
      {
        category: "本地游戏 / 运输经营",
        level: "趣味发现 · 非今日发布",
        title: "OpenTTD：给城市铺铁路，顺手把整张地图搞成交通网",
        summary: "修车站、铺线路、设计铁路交汇和货运网络，看列车与城市一起长起来。适合喜欢规划、调度和‘再优化一下就睡’的人；建议先留半小时，它并非一分钟小游戏。",
        why: "免费开源，代码 GPL-2.0，第三方组件与基础素材另有许可；官方提供 Windows/macOS/Linux 等版本。选稳定版与自由基础资源，单机本地玩，联机/下载附加内容才需要网络。官方成品比源码构建简单，旧存档先备份；地图和车辆规模会影响性能，未统一测最低 RAM。",
        meta: ["GPL-2.0 · 素材 / 依赖另计", "本地单机 / 可联机", "经营与调度 · 30 分钟起"],
        source: "https://github.com/OpenTTD/OpenTTD",
        playUrl: "https://www.openttd.org/downloads/openttd-releases/latest",
        playLabel: "官方下载 ↗"
      },
      {
        category: "本地游戏 / 卡丁车竞速",
        level: "趣味发现 · 非今日发布",
        title: "SuperTuxKart：不必讲道理，先跑一圈卡通赛车",
        summary: "开卡丁车、吃道具、跑不同主题赛道，适合暂时不想思考技术时换换脑子。单人先跑一场约 5–10 分钟，也可再研究多人模式；重点是好玩，不是写实驾驶。",
        why: "免费开源，代码 GPL，资源按各自许可；官方提供 Windows/macOS/Linux/Android 渠道。需支持相应 OpenGL/OpenGL ES 的图形设备，画质和帧率按设备调整，不是完全不吃 GPU 的网页小玩具。单机与在线模式分开，下载请用官网，未实际安装或验证手柄/手机体验。",
        meta: ["代码 GPL · 游戏资源另计", "桌面 / Android · 需图形支持", "卡丁车 / 道具 · 5–10 分钟"],
        source: "https://github.com/supertuxkart/stk-code",
        playUrl: "https://supertuxkart.net/Download",
        playLabel: "官方下载 ↗"
      },
      {
        category: "浏览器游戏 / 文字探索",
        level: "趣味发现 · 非今日发布",
        title: "A Dark Room：从点一团火开始，不剧透它会变成什么",
        summary: "极简界面、文字和少量按钮，随着操作逐渐展开。建议先给它 10 分钟，不要急着看攻略；如果被吸引再慢慢玩，适合喜欢探索与留白的人。",
        why: "免费浏览器版，代码 MPL-2.0，仓库列出简体中文入口；手机商店版不据此当成免费或与网页版完全一致。在线页已核对，存档依赖浏览器环境，建议使用游戏的导入/导出功能并避免清理站点数据。可看源码但不必编译，不宣称已验证所有离线/跨设备存档行为。",
        meta: ["MPL-2.0 · 免费浏览器版", "简体中文入口 · 文字探索", "先体验 10 分钟 · 留意存档"],
        source: "https://github.com/doublespeakgames/adarkroom",
        playUrl: "https://adarkroom.doublespeakgames.com/?lang=zh_cn",
        playLabel: "在线玩 / 简体中文 ↗"
      },
      {
        category: "浏览器游戏 / 数字合并",
        level: "趣味发现 · 非今日发布",
        title: "2048：老朋友也留一个官方入口，随时开局滑几下",
        summary: "滑动棋盘，让相同数字合并，在有限空间里留住下一步。没门槛、短局、规则清楚，适合 3–5 分钟；如果嫌经典，还能拿 MIT 源码改成自己的数字或图案版。",
        why: "源码 MIT，项目仓库链接官方在线版本；桌面用方向键，手机用滑动。网页入口已返回正常，未实际游玩；当前站点的推广、存储或外链行为不能由旧源码推定。先用网页，不必下载第三方同名 APK；浏览器记录可能随清理数据丢失。",
        meta: ["MIT · JavaScript", "方向键 / 滑动 · 3–5 分钟", "经典发现 · 官方入口"],
        source: "https://github.com/gabrielecirulli/2048",
        playUrl: "https://play2048.co/",
        playLabel: "在线玩 ↗"
      }
    ],
    deepDive: {
      title: "23 个物理关节，为什么仍要传 29 个槽位？",
      text: "事实：LeRobot 的 G1-23 接入保留 Unitree 的 29 槽 DDS 契约，活跃手臂索引是 15–19 与 22–26，不把它们重新压成连续序号；缺失关节的增益/默认值为零，发命令前清空闲置槽，但控制器仍可获得完整传输反馈。动作/观测特征则只暴露活跃关节。判断：可复现机器人软件的关键不只是策略网络，而是物理关节、消息索引和策略输入的映射不漂移。局限：G1-23 尚不支持文档中的 MuJoCo 原生模型、SONIC 或重力补偿；G1-29 的教程不能无差别照抄。下一步：先在纯软件契约测试里检查索引、无效向量和闲置槽，再由有资质团队按厂商安全流程验证；不要用错型号仿真通过替代实体兼容性证据。",
      source: "https://github.com/huggingface/lerobot/blob/3991580a5673f5f0219a4e8835a5f973eeccf9a7/docs/source/unitree_g1.mdx"
    },
    noise: "判断：‘ComfyUI 新增超分节点’不等于‘新开源超分模型可离线部署’。本次 Crystal Video Upscaler 改动在 Partner API 路径，涉及上传与外部服务，故未作为本地超分项目重点推荐。类似地，P2P 远程浏览器不等于手机端推理，dependency hotfix 不等于导出语义无误，G1 接入也不等于新的通用 VLA。今天保留原有超分与具身技术分类，不用这些概念偷换来凑数。"
  },
  {
    date: "2026-10-19",
    label: "OCT 19",
    pulse: "今天的信号是从‘能跑’转向‘运行边界可验证’：视频生成优化同时改变结果与接口，手机 DSP 改善注意力数据搬运，RTL 与推理服务修复错误，常驻 Agent 补强恢复与审批。本期研究截止北京时间 10 月 19 日 10:10；先查 GitHub Daily / All languages，再核对官方 Release、提交和迁移文档，收录 7 条。‘本地可部署’表示可自行运行，并不表示所有项目都适合普通电脑；没有新权重或实机证据的方向不凑数。",
    metrics: [
      { value: "7", label: "今日信号" },
      { value: "7", label: "本地可部署" },
      { value: "1", label: "具身进展" },
      { value: "1", label: "FPGA / EDA" }
    ],
    items: [
      {
        category: "视频生成",
        level: "OCT 18 SDK 1.5.0 · 非今日发布",
        title: "LTX-2：视频解码与 DFR 内存优化，同时有破坏性接口迁移",
        summary: "官方代码和 changelog 更新到 1.5.0：去噪减少逐步 CPU 同步，多 GPU 解码直接流向 MP4，DiffVAE 降低预留显存，并修复旧 PyTorch 下长 1080p 片段从第 128 帧出现灰尾的问题。相较此前 DFR 管线接入，这是 SDK、解码与接口的新进展，不是新一代模型首发。",
        why: "适合本地视频工作流与多卡维护者。Python ≥3.10、PyTorch；最快 natten 路径是 Linux/CUDA，其他平台回退不代表同速。可用 FP8 与 CPU/磁盘 offload，RAM/VRAM 随帧数、组件和分辨率变化，无统一最低值；LTX Community License 按模型版本核对，不能当 Apache/MIT。关键帧改用显式 replace/guide，旧独立插值入口已移除；DFR 分块/FP8 和解码舍入令输出不再逐位一致。先固定旧版短片作质量、显存和耗时回归。",
        meta: ["SDK 1.5.0 · 10/18", "FP8 / offload · 无统一显存下限", "LTX Community License · 有破坏性变更"],
        source: "https://github.com/Lightricks/LTX-2/blob/e98f6d927d83c92ef2be6aec76c8440b19306e39/CHANGELOG.md"
      },
      {
        category: "图像生成 / 工作流",
        level: "OCT 19 RELEASE · v0.42.0",
        title: "ComfyUI 0.42.0：MOSS-Image 进入正式版本，修正 CPU 量化路径判断",
        summary: "北京时间 06:10 发布。相较 16 日的 0.41 与 17 日的 MOSS 模型介绍，新版本正式纳入 MOSS-Image、Qwen 3.x 性能调整、TextGenerate think-block 修复和摄像头修复；设备判断不再把 CPU 视为可执行相关 FP8/NVFP4/MXFP8/INT8 计算的后端。",
        why: "适合搭建本地图像与文本联动工作流的用户。GPL-3.0 代码，模型各自授权；Windows/Linux/macOS 的具体 GPU 与 PyTorch 组合需按官方安装路径核对。可选量化和卸载不等于 CPU 能原生加速所有低比特格式，也不能由模型文件大小推算整栈 RAM。先备份 workflow/custom nodes，固定组件并测试文字、摄像头和设备回退。Partner API 节点仍可能依赖云端与费用，不能把它们算成离线模型；发布后新增的 MOSS RoPE 改动也不混入该 tag。",
        meta: ["GPL-3.0（代码）", "正式 Release · MOSS / Qwen", "模型与插件另核对 · API 节点非离线"],
        source: "https://github.com/Comfy-Org/ComfyUI/releases/tag/v0.42.0"
      },
      {
        category: "端侧 LLM 推理",
        level: "OCT 19 MAIN BRANCH · Hexagon 注意力",
        title: "llama.cpp：跳过完全遮蔽的 KV 块，改善 DSP 长上下文路径",
        summary: "Hexagon FLASH_ATTN_EXT 扫描 mask，减少无效 KV 块的 DMA 搬运，并调整 HMX/HVX 内核选择阈值；同一窗口另解除多流注意力的一项限制。相较昨日 Q1_0/Q2_0 算子覆盖，这是注意力访存和滑动窗口模型的新路径，不是新的量化格式。",
        why: "适合支持 Hexagon HTP 的 Snapdragon Android/Linux 开发者。MIT，需兼容设备/运行库及源码构建；模型、KV cache、上下文长度决定 RAM，未给跨芯片 tokens/s、功耗或统一最低配置。全遮蔽块跳过不会让所有上下文等比例加速，多流支持也不保证整模型完全卸载。固定 GGUF、芯片与实际后端，分别测 prefill/decode、长短上下文、正确性、温升和 CPU 回退，再决定是否采用。",
        meta: ["MIT", "Snapdragon HTP · HMX / HVX / DMA", "主分支 · 不承诺统一加速倍率"],
        source: "https://github.com/ggml-org/llama.cpp/commit/31288c9c66e59377f7788d920678a565bb89dd37"
      },
      {
        category: "FPGA / SystemVerilog",
        level: "OCT 19 MAIN BRANCH · 有符号运算",
        title: "Verilator：保留内联后的扩展类型，修复 signed 比较错误",
        summary: "C++ 函数内联重绑定局部变量引用时保留既有 dtype，避免覆盖之前扩宽的引用类型；新增拼接前导 0/1 后做 signed 比较的回归。与昨日 unpacked 数组方向修复不同，这是位宽扩展与符号语义的正确性问题。",
        why: "适合参数化 RTL、比较器及位宽转换 testbench 作者。LGPL-3.0 或 Artistic-2.0；Linux/WSL 普通 CPU 源码构建，无 GPU 门槛。固定提交，运行新增 t_inline_cfuncs_extend 用例，再以边界值对照另一仿真器及原回归；不能将该修复写成所有 signed/unsigned 问题均已消除。本项不增加 FPGA 器件支持，也没有综合资源、时序或板上 Fmax 数据。",
        meta: ["LGPL-3.0 / Artistic-2.0", "dtype / 位宽 / signed · 有新增回归", "主分支 · 仿真非综合"],
        source: "https://github.com/verilator/verilator/commit/45b5e1dcf9b8ce5018e4889e2989aa3601e4ab69"
      },
      {
        category: "机器人仿真",
        level: "OCT 19 DEVELOP · Newton 重构 1/N",
        title: "Isaac Lab：物理管理器从全局类状态改为每个仿真实例拥有",
        summary: "SimulationContext 持有 sim.backend_manager；资产、传感器与 MDP 访问该实例，views 也改为每实例按路径索引。与 17 日 contact reset 修复不同，这是 PhysX/OVPhysX/Newton 的 API 与状态所有权迁移；只是系列第一步，不能提前宣称后续整步 CUDA graph 或同步消除已交付。",
        why: "适合维护自定义仿真后端、传感器或 RL 环境的团队。BSD-3-Clause；算力/显存取决于后端和场景，无新增最低配置。常见类级调用有弃用转发，但类身份判断、views 键及重写类方法等有不兼容项。作者报告 kitless 与契约测试；需 Isaac Sim 的 PhysX 资产/传感器/环境测试并未在该验证环境运行。这里没有新增机器人平台、实体传感器、VLA 权重/数据或实机成功率，硬件成本不适用；先迁移自有插件并重跑各后端回归。",
        meta: ["BSD-3-Clause", "仿真 API / 状态隔离 · 非实体结果", "develop · 有破坏性项 / 验证范围限制"],
        source: "https://github.com/isaac-sim/IsaacLab/commit/31cb07303c37a02e64c64f555f31f5b31a7636b5"
      },
      {
        category: "LLM 推理服务",
        level: "OCT 19 MAIN BRANCH · Triton MLA",
        title: "vLLM：修复解码偏移溢出，并把 logits workspace 纳入显存预估",
        summary: "Triton decode 的批次偏移改用 int64，避免大批次与 split-KV 工作区越过 int32 范围；MLA 在 memory profiling 阶段预留持久工作区，避免 KV cache 挤占后续所需内存。新增超 2³¹ 偏移场景的测试，对照整批末项与单项输出。",
        why: "适合管理支持该后端的 GPU 推理服务，尤其长 max_model_len、大 decode batch 或并行配置。Apache-2.0，通常 Linux/CUDA 或 ROCm；显存取决于模型/量化、batch、KV 与工作区，不是 CPU/手机部署更新。没有新的吞吐倍率或所有后端均受影响的结论。固定提交与实际 attention backend，重新做容量/图捕获/输出一致性回归；正确计入工作区后可分配 KV 容量可能变化，不能只复用旧的并发上限。",
        meta: ["Apache-2.0", "Triton MLA · int64 / workspace", "主分支 · GPU 服务容量需重测"],
        source: "https://github.com/vllm-project/vllm/commit/689effee6d07bfeb0afe42d44046141657238c23"
      },
      {
        category: "Agent 运行时 / 权限",
        level: "OCT 19 RELEASE · v2026.10.5",
        title: "OpenClaw：稳定版强调重启恢复，以及改写工具参数后的二次审批",
        summary: "北京时间 05:47 发布，版本号中的 10.5 不是发布日期。相较已有日报的编码工具与凭据 UI，新增关注点是更新中断/租约恢复、Gateway 重启后续跑和已批准工具参数被普通 hook 改写时重新申请审批；否则阻止调用。",
        why: "适合在个人电脑运行常驻 Agent 的用户。MIT，官方安装器支持 macOS/Linux/Windows；自管运行时要求 Node 24.16+ 或 26.1+，推荐 26。Gateway 不等于内置本地模型，云模型/渠道仍有费用与数据流出，本地权重另计 RAM/VRAM。主会话工具默认可在宿主运行，需主动配置 sandbox，不能把升级当成沙箱隔离或 exactly-once 保证。先备份状态，在测试工作区演练重启、插件参数改写、拒绝/超时及重复外部动作，核对执行记录后再接敏感权限。",
        meta: ["MIT · 正式 Release", "跨平台 Gateway · 模型成本另计", "恢复 / 审批增强 ≠ 默认沙箱"],
        source: "https://github.com/openclaw/openclaw/releases/tag/v2026.10.5"
      }
    ],
    deepDive: {
      title: "Agent 审批应绑定最终参数，而不是只批准工具名字",
      text: "事实：OpenClaw 的策略文档把审批绑定到参数快照；普通 hook 若改变 trusted policy 已获批的参数，必须带最终参数重新请求批准，否则阻止。较低优先级 hook 仍可否决；原生工具中继的契约可能更窄，不能照搬参数改写。after_tool_call 只是执行后观测，既不能撤回执行，也不能由没有 error 字段推断成功。判断：这比‘全自动演示’更值得精读，因为插件链里批准 A、最后执行 B 是容易忽略的权限漏洞。局限：它不是操作系统沙箱、外部副作用回滚或恰好执行一次。下一步：在无真实凭据的临时工作区，测试原参通过、改参无审批被拦、改参另行批准、后续否决和超时；同时核对审计记录中的最终参数与实际动作。",
      source: "https://github.com/openclaw/openclaw/blob/v2026.10.5/docs/plugins/hooks/tool-policy.md"
    },
    noise: "判断：‘低比特文件更小’与‘恢复后能继续’都容易被包装成全链路可靠。前者还取决于算子、KV 和阶段工作区，后者不保证外部写入不会重复；应测实际设备与失败路径。今天也排除了搜索结果看似新鲜、但官方发布时间已在窗口外的 Rulesync 版本，不能把网页抓取时间当技术发布日期。本期未筛到足够强的独立超分或新增实体机器人验证，保留这些历史技术分类，但不凑项目。"
  },
  {
    date: "2026-10-18",
    label: "OCT 18",
    pulse: "今天最值得动手的是运行与正确性边界：FLUX.2 的 VAE 分块降低阶段性内存压力，Hexagon 补齐低比特算子，RTL 数组方向与 Python 依赖条件表达式也有实质修复。本期于 10 月 18 日整理，研究截止北京时间 23:05；GitHub Daily / All languages 仅作候选入口，最终按一手提交筛选。今天收录 5 条，不重复昨天的模型发布，也不为具身或超分凑数。",
    metrics: [
      { value: "5", label: "今日信号" },
      { value: "5", label: "本地可部署" },
      { value: "0", label: "具身进展" },
      { value: "1", label: "FPGA / EDA" }
    ],
    items: [
      {
        category: "图像生成 / 工作流",
        level: "OCT 18 MAIN BRANCH · 分块 VAE",
        title: "InvokeAI：FLUX.2 编码与解码加入分块及 OOM 重试",
        summary: "新增 VAE Tiled/Tile Size 控制、分块工作内存估算与一次 OOM 后的分块重试；自动预分块还照顾 Windows 可能分页而非直接 OOM 的情形。与前期 InvokeAI 7 alpha 和昨日 FLUX.3 扩写块不同，这是 FLUX.2 编解码阶段的具体内存路径。",
        why: "适合本地大图或编辑时 VAE 成为瓶颈的用户。Apache-2.0 代码、模型权重另核对；CUDA/MPS/CPU 路径视配置而定，显存和 RAM 仍依赖分辨率、tile 与驻留组件，未给统一最低配置。分块并非 pixel-identical，差异可能遍布图像而不只在接缝；固定 seed 对比纹理、色调、边缘和峰值内存，不能把它写成主模型也被量化或任意小显存都能跑。当前为主分支。",
        meta: ["Apache-2.0（代码）", "FLUX.2 VAE · 分块 / 工作内存", "主分支 · 非逐像素等价"],
        source: "https://github.com/invoke-ai/InvokeAI/commit/38884a8527b6fbd0b4c8104609f0906b27f2d261"
      },
      {
        category: "端侧 LLM 推理",
        level: "OCT 18 MAIN BRANCH · Hexagon",
        title: "llama.cpp：Hexagon 扩展 Q1_0 / Q2_0 与 Hadamard 算子",
        summary: "在同日加入 Q1_0/Q2_0 基础支持后，进一步补齐 flat/tiled GET_ROWS 与 Hadamard MUL_MAT 路径，并调整相关量化内核。相较 10 月 12 日 IM2COL_3D 和 16 日 OCR 预处理，这是新的 Snapdragon 低比特算子覆盖。",
        why: "适合维护支持 Hexagon HTP 的 Snapdragon Android/Linux 端侧部署。MIT；需兼容设备、运行库及源码构建，内存/量化质量取决于具体模型，未公布跨芯片 tokens/s、功耗或最低 RAM。算子支持不是所有 1/2-bit 模型均能完整卸载的证明；固定 GGUF 和芯片，检查实际后端与 CPU 回退，测输出质量、温度和持续吞吐后再评估。",
        meta: ["MIT", "Snapdragon Hexagon HTP · Q1_0 / Q2_0", "主分支 · 无统一速度/能耗结论"],
        source: "https://github.com/ggml-org/llama.cpp/commit/848bbda9041decd87904f7eb5a2990863ecce03b"
      },
      {
        category: "FPGA / SystemVerilog",
        level: "OCT 18 MAIN BRANCH · 数组方向",
        title: "Verilator：修复相反索引方向的 unpacked 数组赋值与比较",
        summary: "处理 unpacked array 在升序/降序范围之间赋值、比较时的映射，修改常量求值、实例连接与生成 C++ 的相关路径。提交只称部分解决关联问题；与 16 日层级 inout 接口、15 日线程调度是不同进展。",
        why: "适合混用 [0:N] / [N:0] 数组的参数化 RTL 和 testbench 作者。LGPL-3.0 或 Artistic-2.0，Linux/WSL 普通 CPU 源码构建，无 GPU 门槛。先用带明显元素标签的最小例子，比较赋值、相等判断及端口连接，再跑原有回归；不要将索引方向修复扩大成所有数组语义均已完整。未涉及器件支持、综合资源或板上 Fmax。",
        meta: ["LGPL-3.0 / Artistic-2.0", "unpacked array · 方向映射", "主分支 · 仿真正确性"],
        source: "https://github.com/verilator/verilator/commit/4e971401ea56a9fbe10a95eac09f3db9c1a0d695"
      },
      {
        category: "Python 工具链",
        level: "OCT 18 MAIN BRANCH · 解析器算法",
        title: "uv：处理 extras 与可达性时直接操作条件决策图",
        summary: "环境 marker 原本虽以决策图存储，部分运算仍先展开成 DNF，紧凑表达式可能膨胀成指数级子句。新实现直接在图上替换 extra 条件、检查 Python/平台可达性并复用共享节点；渲染输出时仍需要 DNF。",
        why: "适合维护复杂跨平台依赖、可选 GPU extras 与大型 lockfile 的团队，也值得作为系统算法源码精读。Apache-2.0/MIT、跨平台 CPU 工具；此处没有给出某个真实项目的 RAM 或耗时降幅，不能承诺所有安装更快。固定同一 lock/导出条件，检查导出语义、解析时间与内存，再升级共享 CI。它不同于 0.13.1 的卸载/并发修复，尚未据此确认新的稳定版已发布。",
        meta: ["Apache-2.0 / MIT", "决策图 / DNF · extras / markers", "主分支 · 无统一性能倍率"],
        source: "https://github.com/astral-sh/uv/commit/8f8d72eac1349f79d750f9a75690fd8edeab6141"
      },
      {
        category: "开发环境",
        level: "OCT 18 MAIN BRANCH · 只读诊断",
        title: "mise：config explain 按行解释配置，指出不生效的键",
        summary: "新增 mise config explain [KEY]，展示配置键、行号、schema 说明及未知/弃用提示，支持 JSON 和指定文件；即使 mise 拒绝加载配置，也能将其作为普通 TOML 读取。与 16 日的元数据缓存和远程模板 trust 修复不同。",
        why: "适合 CI、跨平台环境及让编码 Agent 修改 mise.toml 的用户。MIT、普通 CPU，无显存要求，源码构建版本才包含该主分支功能。它是只读解释器，不会运行修复或证明任务脚本安全；目前也不解释多层配置最终由哪个值胜出。先在临时目录演练拼错键、带点任务名、弃用项和 JSON 输出，再接入自动化检查。",
        meta: ["MIT", "config explain · 只读 / JSON", "主分支 · 不解释跨文件覆盖胜者"],
        source: "https://github.com/jdx/mise/commit/08e16b2718ad5f3888c6c3df139fac1954bf93a0"
      }
    ],
    deepDive: {
      title: "分块 VAE：为什么省下显存，却不能要求相同 seed 完全同图",
      text: "事实：InvokeAI 的新路径只针对 FLUX.2 编码/解码，按 tile 估算工作内存，必要时提前分块或 OOM 后重试。VAE 的归一化和注意力会看到不同范围，因此 tiled 与整图单次运行并不逐像素等价，差异不局限于拼接处。判断：长期有价值的是把模型驻留、阶段性激活与回退策略分别测量，而不是只看模型文件大小。局限：分块可能以速度和细节一致性为代价，也不解决整个扩散主干的内存门槛。下一步：用同一 checkpoint、seed、分辨率与输入图，比较未分块/不同 tile 的峰值 VRAM、系统 RAM、编码/解码耗时及全图差异；同时记录自动预分块或重试是否实际发生，避免把 Windows 分页变慢误判成算法慢。",
      source: "https://github.com/invoke-ai/InvokeAI/commit/38884a8527b6fbd0b4c8104609f0906b27f2d261"
    },
    noise: "判断：版本号、提交标题和演示都不是完成度证据。今天看到 chaiNNer 主分支将版本改为 0.26.0，但公开 Release 列表仍未提供对应发行，因此不把它包装成已发布稳定版；同理，端侧低比特内核合入不等于所有模型都更快。今天没有足够强的新增实体机器人或独立超分发布，就不重复昨日项目凑数。"
  },
  {
    date: "2026-10-17",
    label: "OCT 17",
    pulse: "补报：图像与机器人模型的开放程度需要逐项核对——MOSS-Image 提供 Base/SFT 与布局控制，REKI 把近期记忆压进动作专家；同一窗口还有接触观测跨 episode 污染与舵机总线边界修复。本期在 10 月 18 日补写，内容仅取北京时间 10 月 17 日结束前已存在的代码/公告；近期非当日发布均另作标注。无法完整还原 17 日 Trending 快照，不声称这是当日热度排名。",
    metrics: [
      { value: "7", label: "今日信号" },
      { value: "7", label: "本地可部署" },
      { value: "3", label: "具身进展" },
      { value: "1", label: "FPGA / EDA" }
    ],
    items: [
      {
        category: "图像生成",
        level: "OCT 16 发布 · 非当日发布",
        title: "MOSS-Image：5B DiT 的 Base/SFT、文字渲染与 JSON 布局控制",
        summary: "OpenMOSS 公开模型与推理代码，主打较长提示词、图中文字及结构化布局。Base 用于适配研究，SFT 用于经过后训练的生成；默认是 50 步 flow-matching Euler，并非宣传帖里所有第三方少步蒸馏版本的同一基线。",
        why: "适合本地海报、中文文字和空间布局实验。代码与官方权重为 Apache-2.0；Python/PyTorch、Gradio/ComfyUI 入口已给出，文本编码与 VAE 的成本仍需计入。官方提供 GPU 常驻、组件搬移和 sequential 三种模式，但未给适用于所有 checkpoint/分辨率的最低显存表。先固定 SFT 与官方采样参数，对比文字错误率、布局偏差和 RAM/VRAM；低显存模式以速度换空间，不能只按 5B 主干估计整栈。",
        meta: ["Apache-2.0（官方代码/权重）", "5B 主干 · 50 步默认采样", "布局 / 文字 · 显存下限未统一给出"],
        source: "https://github.com/OpenMOSS/MOSS-Image/tree/c1355e6b1986dfe8fba3c0455783a05899212342"
      },
      {
        category: "具身智能",
        level: "OCT 16 首发代码 · 非当日发布",
        title: "REKI：2.4B VLA 用缓存 register tokens 保存近期观测",
        summary: "Kyutai 以 Qwen3.5-2B VLM 加 flow-matching 动作专家，每帧保存 32 个 register tokens；公开预训练/基准微调权重、推理和评测入口。作者报告 H100、两路 256² 图像、编译后预测动作 chunk 为 21.8ms，不能转成任意消费卡或机器人闭环帧率。",
        why: "适合可复现 VLA 与短期记忆研究。Linux x86-64、CUDA 12、pixi/Python 3.12；最低显存及机器人完整成本未给出。代码 MIT，部分第三方 Apache-2.0；权重 CC-BY-NC-SA 4.0，数据各自保留许可。Panda/ALOHA/PandaOmron 权重对应仿真基准，另有实机服务接口；项目报告实机实验不等于所有平台可直接部署。首发 README 明确预训练代码/数据流水线仍待后续发布，不能写成完整预训练已可重跑；先做离线回放与仿真，再按自有机器人数据微调。",
        meta: ["代码 MIT / 部分 Apache-2.0", "权重 CC-BY-NC-SA 4.0", "H100 性能报告 · 非通用实机保证"],
        source: "https://github.com/kyutai-labs/reki/tree/12dd1e24acfc01c817e03ecd43f37cc5f9f6b2d1"
      },
      {
        category: "扩散模型工具链",
        level: "OCT 17 MAIN BRANCH · 相较 10/16 新增",
        title: "Diffusers：FLUX.3 原生扩写块与模块化加载说明补齐",
        summary: "16 日新增 prompt_upsampler block，17 日文档明确 FLUX.3 是 ModularPipeline、组件延迟加载、可返回扩写后的 prompt，并说明拆出扩写器及 callbacks 的方法。相较上一期“需另行扩写”，这个新版本已将扩写作为管线前置步骤，旧版行为不能混用。",
        why: "适合做可编辑 prompt、分阶段部署与生成审计的工作流作者。Apache-2.0 代码，FLUX 图像权重许可另核对；Python/PyTorch，额外扩写模型也占显存/内存。固定提交后用 load_components 及文档所示输出方式，不照搬 DiffusionPipeline 的加载/回调假设；可拆出扩写块单独服务，但没有新增消费卡速度或内存基准。保存实际扩写文本，才便于比较不同版本。",
        meta: ["Apache-2.0（代码）", "ModularPipeline · 延迟组件加载", "主分支 · 扩写行为相较前期有变"],
        source: "https://github.com/huggingface/diffusers/commit/b800f828f3951c4d206e154411bcbfa693cd322e"
      },
      {
        category: "机器人仿真",
        level: "OCT 17 MAIN BRANCH · reset 正确性",
        title: "Isaac Lab：reset 后不再读回上个 episode 的接触缓冲",
        summary: "修复 OVPhysX 与 PhysX 的 ContactSensor：部分环境 reset 后、下一物理步前读 observation，旧力、摩擦历史或接触点会重新灌入。新内核按 reset 时间戳跳过，保持零力/历史及 NaN 接触点直到传感器下次更新。",
        why: "适合并行 RL、接触奖励和重置观测研究。BSD-3-Clause；维护者在 Isaac Sim 6.1、OVPhysX 0.6.4 的 CPU/CUDA 与聚焦测试中复现并验证，不是实体传感器测试。所需 GPU/RAM 随仿真规模变化，无新最低显存结论；重跑局部 reset、CUDA graph 回放和 reward 检查，不能把重置后的 NaN 接触点当成故障数据擅自填入旧值。与此前 MicroDuck 建模不同，这是跨 episode 状态隔离。",
        meta: ["BSD-3-Clause", "PhysX / OVPhysX · 仿真传感器", "reset 后观测 · 有聚焦回归"],
        source: "https://github.com/isaac-sim/IsaacLab/commit/0ab97e9c811a7ddabc4fcc08e32ca48b5722d15a"
      },
      {
        category: "机器人 / 舵机总线",
        level: "OCT 16 MAIN BRANCH · 非当日发布",
        title: "LeRobot：Feetech 与 Dynamixel 统一到 rustypot 串口总线",
        summary: "SerialMotorsBus 以 Rust 协议实现替代厂商 Python SDK 表面，事务期间释放 GIL；按精确舵机型号处理寄存器、符号、字节序、校准及扭矩。旧家族类保留为弃用别名，新增 serial-motors extra，依赖 rustypot≥1.13.1。",
        why: "适合 SO-100/101、LeKiwi 等串口执行器链路维护者。Apache-2.0 代码，需电脑/板端、兼容串口适配器及实际舵机；无新 GPU 要求或 BOM 成本数据。提交覆盖模型识别、失联时释放端口、尽量关闭各电机扭矩等边界，但内存总线 mock 不能代替实机时延与安全验收。保留旧环境和校准备份，先无负载验证型号、方向、断开与失败清理，再迁移整机；没有通用加速倍率。",
        meta: ["Apache-2.0", "rustypot · serial-motors", "硬件相关 · 先台架校准/故障验证"],
        source: "https://github.com/huggingface/lerobot/commit/146d8474932c8b566717eb2738ba459337ab71c4"
      },
      {
        category: "FPGA / 综合优化",
        level: "OCT 16 MAIN BRANCH · 非当日发布",
        title: "Yosys：FSM 提取保留 next-state 含 undef 的转移",
        summary: "更新 fsm_extract，对部分位未定义的 next state 按已定义位匹配可选状态，避免直接丢失相关转移，并加入 fsm-undef-next 回归。与 14 日 mcm 常数乘法优化不同，这是状态机提取语义的正确性更新。",
        why: "适合使用 don't-care、状态机自动提取与等价检查的 RTL 团队。ISC、普通 CPU，Linux/WSL 源码构建；提交未提供具体器件资源/时序改进，也不保证保留所有 X 的仿真意义。固定约束，对比提取前后可达性、状态转移和形式等价，重点检查综合 don't-care 与仿真未知值的区别；不应仅因综合通过就认定原 RTL 定义完整。",
        meta: ["ISC", "FSM / undef · 提取正确性", "主分支 · 无器件 PPA 结论"],
        source: "https://github.com/YosysHQ/yosys/commit/8996248bafdd511f353b752be8e94e1f1c36e713"
      },
      {
        category: "编码 Agent",
        level: "OCT 17 MAIN BRANCH · 凭据交互",
        title: "OpenHands：请求凭据改为聊天中的专用卡片",
        summary: "request_secret 从全局弹窗转为对话内的专用输入卡，并补充组件/服务测试。完成结果返回给 Agent 的消息仅携带是否可用等状态，而非凭据值；这是凭据请求流程更新，不是把密钥直接贴进普通 prompt。",
        why: "适合部署编码 Agent、需按需提供第三方凭据的团队。MIT，本地应用/后端按现有环境运行，无新增 GPU 门槛，模型 API 成本另算。专用卡片不等于凭据不会被工具或环境访问；仍需审计存储、注入范围、日志、取消/重复完成及请求归属，并用假 token 验证。与 13 日正式版的 ACP/Docker 进展不同，本项仍为主分支，不宣称已有完整安全认证。",
        meta: ["MIT", "request_secret · 状态回传", "主分支 · 最小权限仍需单独配置"],
        source: "https://github.com/OpenHands/OpenHands/commit/045290739f0af2ae4cc89d2a209c6bd930bb81ee"
      }
    ],
    deepDive: {
      title: "REKI 的记忆在动作专家里：小缓存不等于低复现成本",
      text: "事实：每帧的少量 register tokens 留在动作专家缓存，后续动作可读取近期上下文，而不是反复把所有历史图像送入 VLM；首发 API 要求每个 episode 开始调用 reset 清缓存。作者在 H100 编译路径报告较低额外读取开销，属于特定测试而非任意硬件保证。判断：长期价值在于可以消融“历史是否真的帮助减少动作振荡”，而不只比较模型参数。局限：公开数据来源、开放权重和完整可重跑预训练是三件事，首发快照仍留有后续代码发布项，权重还有非商业许可限制。下一步先固定初始 commit 和基准权重，验证相机方向、state/action 顺序与归一化；比较有/无记忆、跨 episode 清缓存及长任务失败模式，再考虑自有硬件微调，不能将仿真成功率直接套到实机。",
      source: "https://github.com/kyutai-labs/reki/tree/12dd1e24acfc01c817e03ecd43f37cc5f9f6b2d1"
    },
    noise: "判断：“5B 图像模型”“2.4B VLA”容易让人低估整栈成本。MOSS 仍有文本编码器、VAE 与采样成本，第三方少步蒸馏不能混作官方 50 步基线；REKI 的 H100 动作 chunk 延迟不是从相机到实体执行器的闭环延迟。补报宁可标注非当日发布与未开放项，也不把演示、仿真分数或网页抓取时间写成当日实机突破。"
  },
  {
    date: "2026-10-16",
    label: "OCT 16",
    pulse: "今天最强的信号是可控图像生成进一步开放：FLUX 3 Image Klein 释出权重并进入本地工具链，但参数规模、整管线显存和消费级量化工作流必须分开看。其他值得动手的变化落在视觉模型并行、机器人规划边界、RTL 层级仿真及开发环境信任。已浏览 GitHub Daily / All languages，并核对过去 24–72 小时一手资料；日期按北京时间，研究窗口截至 10 月 16 日 10:14。7 项本地可部署包含研究级组件，不代表全部适合普通电脑。",
    metrics: [
      { value: "7", label: "今日信号" },
      { value: "7", label: "本地可部署" },
      { value: "1", label: "具身进展" },
      { value: "1", label: "FPGA / EDA" }
    ],
    items: [
      {
        category: "图像生成",
        level: "10/15 权重 · 10/16 工具接入",
        title: "FLUX 3 Image Klein：5.6B 开放权重，文生图与多参考编辑统一",
        summary: "权重于 10 月 15 日发布（非今日发布），支持最多 10 张参考图与框选布局；5.6B 仅指图像 Transformer。蒸馏版默认 16 步，Base 面向训练。今日 Diffusers 接入和 ComfyUI 0.41.0 发行让本地尝试有了明确入口，不是昨日 LightVAE 新闻的重复。",
        why: "适合本地生图、编辑与 LoRA 研究。维护者称 ComfyUI int8 可在 RTX 3070 级 8GB 显卡运行；这不能套用到参考代码：后者在 B200、1024²、关闭扩写器时测得 BF16/FP8/NVFP4 峰值 31/26/25GB，NVFP4 还要求 Blackwell。完整流程另有文本编码器与提示词扩写器，RAM/磁盘仍要实测。参考代码 Apache-2.0，图像权重为自定义 FLUX Kommunity License，商用与衍生用途须逐项核对，不是无条件 Apache/MIT 权重。",
        meta: ["ComfyUI int8：官方称 8GB 可运行", "参考代码显存数据 ≠ ComfyUI 门槛", "代码/模型许可分开核对"],
        source: "https://huggingface.co/black-forest-labs/flux-3-image-klein"
      },
      {
        category: "图像生成 / 多设备推理",
        level: "OCT 15 MAIN BRANCH · 非今日发布",
        title: "Diffusers：Qwen-Image-2.1 加入张量并行计划",
        summary: "对注意力与 SwiGLU 的线性投影配置列/行分片，修正分片后仍按完整 head 数 reshape 的问题，并加入 Neuron 张量并行测试；输入投影、共享 modulation 与输出层仍复制。与前期 FLUX2 缓存兼容不同，这是多设备分担模型计算。",
        why: "适合已有多加速器工作站或 Neuron 环境的部署开发者，不是单张消费级显卡直接减半显存的开关。Python/PyTorch 分布式，代码 Apache-2.0、模型许可另查；此次没有跨硬件吞吐、通信开销或最低显存表。固定提交与模型，先核对分片/复制层、数值一致性及每设备峰值，再比较端到端延迟；不要把“有 TP 测试”写成所有 GPU/TPU 后端均已验证。",
        meta: ["Apache-2.0（代码）", "Tensor Parallel · Neuron 测试", "主分支 · 无通用加速倍率"],
        source: "https://github.com/huggingface/diffusers/commit/ee849197ce45360e4f13b5c6bf6bf2e8e0b0ee78"
      },
      {
        category: "FPGA / SystemVerilog",
        level: "OCT 16 MAIN BRANCH · 层级边界",
        title: "Verilator：层级仿真边界支持 inout 端口",
        summary: "在层级与库封装路径处理双向端口：内部以输入、输出值和逐位 enable 表示，SystemVerilog wrapper 按选项保留 inout，或暴露拆分端口。新增层级/三态/库封装回归；昨日是少量激活任务的线程调度，本次是接口兼容能力。",
        why: "适合拆分大型 RTL、封装受保护库及含双向总线的 testbench 团队。Linux/WSL CPU 源码构建，LGPL-3.0 或 Artistic-2.0。仍有 unpacked-array inout 的报错回归，不能推断任意三态设计已完整支持。先比较驱动、enable、释放与冲突场景，并交叉核对另一仿真器；没有新增 FPGA 器件支持、LUT/DSP 或布局布线时序数据。",
        meta: ["LGPL-3.0 / Artistic-2.0", "hierarchical / lib wrapper / inout", "仿真兼容 ≠ 器件实现结果"],
        source: "https://github.com/verilator/verilator/commit/1272f73557191b4028d24cfa4c5667e92087a8d2"
      },
      {
        category: "具身智能",
        level: "OCT 15 MAIN BRANCH · 非今日发布",
        title: "LeRobot：外部 VLM 可做问答与子任务规划，保留人工接管边界",
        summary: "新增 external planner，为 /vqa 和 /autosteer 提供兼容 API 的视觉语言规划器；可显式限制子任务词表、保留观测/命令历史，并丢弃人工 /subtask 之后迟到的旧回复。这不同于前期 G1 推理传输与昨日 MicroDuck 舵机仿真。",
        why: "适合已有相机、机器人策略与 rollout 的开发者，可另起本地 Qwen3-VL-8B 服务，或选择托管 VLM；前者的 GPU/量化显存、后者费用与图像外发要另评估。Apache-2.0 代码，策略权重/数据许可分别核对。文档仅称本地 inference 路径经过硬件尝试，未给机器人型号、成本、任务成功率或远程路径实机验证。规划接收不等于动作成功，首次 autosteer 等待、动作队列失效与 hold 支持都必须验证；词表读取失败还可能退回自由文本，远程策略应显式提供词表。",
        meta: ["Apache-2.0（代码）", "相机 + VLA + 独立 VLM", "局部硬件尝试 · 无通用实机保证"],
        source: "https://github.com/huggingface/lerobot/commit/297774fca4e3ad0aa34e7425fbf937111637e77b"
      },
      {
        category: "本地 OCR",
        level: "OCT 16 MAIN BRANCH · 图像预处理",
        title: "llama.cpp：LightOnOCR 不再把小图长边强行放大到 1540",
        summary: "将最长边设为上限，而不是固定目标；小图按原尺寸附近处理，仍按视觉 patch/merge 要求对齐。新增测试包括 448×280 保持不变、463×300 对齐到 476×308、2000×1000 缩到 1540×784。与昨日 CPU SET_ROWS 缓冲修复不同。",
        why: "适合本地文档 OCR 和视觉输入管线作者，可避免无必要的输入放大；这不是超分模型，也未证明 OCR 准确率统一提升。MIT、CPU/GPU 后端视构建而定；模型、视觉投影器、量化和输入尺寸共同决定内存，提交未给硬件下限。固定 GGUF/投影器与测试文档，对比预处理尺寸、文本误差、布局和延迟，尤其覆盖小截图、细字与大页面。",
        meta: ["MIT", "LightOnOCR / mtmd · patch 对齐", "主分支 · 无统一精度/性能结论"],
        source: "https://github.com/ggml-org/llama.cpp/commit/2f729cfa4ca6f55b8bacf67bb2ba92cb9548e291"
      },
      {
        category: "开发环境",
        level: "OCT 15 RELEASE · 非今日发布",
        title: "mise v2026.10.11：减少 GitHub API 请求，并堵上远程任务模板信任缺口",
        summary: "公开版本元数据改从 mise-versions 获取并复用缓存；维护者单台 Linux x64 冷缓存测试中，Python 版本列表查询由 961ms 降至 93ms，不能推广为所有安装快十倍。远程任务头中带模板表达式时，现在先要求信任引用它的配置。",
        why: "适合管理 Python/Node/CLI 版本、CI 和 Agent 工作区的人。MIT，普通 CPU、Linux/macOS/Windows 各自验证；无需 GPU。此前仅列出/查看/验证远程任务，也可能渲染带 exec 的头模板；今天新增的是这个具体信任修复，区别于前期全局自更新。升级后核对 metadata 来源、离线缓存、私有仓库与 paranoid 模式例外，固定 lockfile；不要为了自动化方便跳过 trust，也不要把版本缓存当安装产物验证。",
        meta: ["MIT", "正式版 · 版本管理 / 任务信任", "速度数字仅限给定机器和命令"],
        source: "https://github.com/jdx/mise/releases/tag/v2026.10.11"
      },
      {
        category: "Python 静态分析",
        level: "OCT 15 RELEASE · 非今日发布",
        title: "Ruff 0.17.1：修正无效 comprehension 建议与可变容器判定",
        summary: "修复 PERF401/PERF403 给出无效推导式建议、多个前导注释下的 dedent，以及部分类型注解误报；更多 collections/weakref 容器被视为可变。相较 10 月 10 日的 0.17.0 默认规则与签名变化，这是新的分析正确性补丁。",
        why: "适合让 CI 或编码 Agent 依据 lint 建议改代码的人；不是普通依赖刷新。Apache-2.0/MIT，跨平台 CPU 预编译包，无显存门槛，内存随代码规模变化。建议先固定版本、只跑检查并审阅差异，再在测试分支启用修复；规则无误报不等于重写保留所有业务语义，仍需单元测试。",
        meta: ["Apache-2.0 / MIT", "正式版 · CPU 跨平台", "PERF401 / PERF403 · 修复前审阅"],
        source: "https://github.com/astral-sh/ruff/releases/tag/0.17.1"
      }
    ],
    deepDive: {
      title: "FLUX 3 Klein：真正的本地工作流是“扩写—编码—生成—解码”",
      text: "事实：模型接收完整场景描述，官方要求先用提示词扩写器（其自带版本或其他合适 LLM）组织短请求与参考图；Diffusers 不自动做这一步。ComfyUI 模型卡也提醒：编辑模板没有扩写分支，须先获得描述再送入。判断：长期价值不只是新权重，而是文生图、多参考和布局控制的统一接口；可复现评测必须保存扩写后的 prompt、seed、精度及工作流。局限：框坐标是布局引导而非硬 mask，编辑仍可能改变目标区域外内容。建议先用固定小样本比较原短句与固定扩写描述，独立测扩写、加载、采样耗时及 RAM/VRAM；8GB 路线从官方 ComfyUI int8 模板起步，不把参考代码的 FP8/NVFP4 当同一方案，也不要只按单个权重文件大小购置硬件。",
      source: "https://huggingface.co/black-forest-labs/flux-3-image-klein-comfy"
    },
    noise: "判断：“开放权重 + 更小参数量”容易被过度解读为免费、低门槛且各平台同速。FLUX 3 的图像主干、文本编码与扩写器是不同成本项，参考代码和 ComfyUI 的内存路径也不同；厂商演示、API 延迟和消费级离线端到端延迟不能混比。今天未找到足够强、已核验的独立超分新发布，保留昨日工具而不重复凑数；机器人规划器能给出指令也不等于策略已成功完成。"
  },
  {
    date: "2026-10-15",
    label: "OCT 15",
    pulse: "今天的有效信号集中在运行边界：长视频超分用磁盘分段控制内存，视频 VAE 支持拆分加载，Agent 审批细化到单次工具调用，机器人仿真开始认真建模舵机延迟与齿隙。已浏览 GitHub Daily / All languages，再回到一手仓库核验；日期按北京时间，研究窗口截至 10 月 15 日 10:51。7 项“本地可部署”包含源码与研究组件，不代表普通电脑都能即装即用。",
    metrics: [
      { value: "7", label: "今日信号" },
      { value: "7", label: "本地可部署" },
      { value: "1", label: "具身进展" },
      { value: "1", label: "FPGA / EDA" }
    ],
    items: [
      {
        category: "超分辨率",
        level: "OCT 12 近期新项目 · 非今日发布",
        title: "RTX VSR Long Video：为 ComfyUI 长视频做磁盘分段超分",
        summary: "这是 NVIDIA RTX VSR 的独立集成，不是新扩散模型：逐帧/分块处理，将临时编码段写入磁盘，再拼接输出并保留音轨，避免把整条未压缩视频留在 RAM；提供放大、去噪、去模糊和视频预览。仓库最近提交为 10 月 12 日，处于本期 72 小时研究窗口内。",
        why: "适合已有 RTX 和 ComfyUI、处理长片时被内存卡住的人。代码 Apache-2.0，NVIDIA SDK/模型另有条款；需要兼容 CUDA/PyTorch、nvidia-vfx≥0.2 和 FFmpeg，NVENC 还要求对应编码器。当前仅 SDR 8-bit；H.264 NVENC 每轴上限 4096，更大输出需另选编码路径。未给显存/RAM 下限或对照基准，先用短片核对音画、帧率、细节和临时磁盘峰值；低 RAM 是架构目标，不是零内存或零磁盘成本。",
        meta: ["Apache-2.0（集成代码）", "NVIDIA RTX · SDK / FFmpeg", "SDR 8-bit · 无统一硬件基准"],
        source: "https://github.com/tritant/ComfyUI_NVIDIA_RTX_VSR_Long_Video/tree/b20565455379998d3a22c07eb959d0a235034bde"
      },
      {
        category: "图像生成 / 工作流",
        level: "OCT 15 MAIN BRANCH · 视频 VAE",
        title: "ComfyUI：接入 MiniMax-H3 LightVAE，允许独立编码器/解码器",
        summary: "加载器识别 LightVAE Lite 中剪枝后只保留 shortcut 的编码模块，并按权重是否包含对应部分构建 encoder 或 decoder。相较昨日 0.40.0 正式版，这是今天主分支新增的 VAE 兼容能力，不应混写成该稳定版自带。",
        why: "适合拆分视频编码、采样、解码或评估轻量 VAE 的工作流作者。GPL-3.0 代码，VAE 权重许可另查；Python/PyTorch，GPU 与显存需求取决于权重精度、分辨率和时序长度。此次没有端到端速度、质量或显存节省数字，“Light”不等于已证明低显存。固定提交和原始 VAE，对照时间一致性、重建误差、峰值内存及独立加载行为。",
        meta: ["GPL-3.0（代码）", "MiniMax-H3 · encoder / decoder 拆分", "主分支 · 无通用提速结论"],
        source: "https://github.com/Comfy-Org/ComfyUI/commit/1d9cec9e8cab32f26360254031c967d25e3fbc6b"
      },
      {
        category: "FPGA / SystemVerilog",
        level: "OCT 15 MAIN BRANCH · 多线程仿真",
        title: "Verilator：少量激活逻辑直接串行执行，避免唤醒工作线程",
        summary: "为触发条件记录静态逻辑代价；当当前被触发的宏任务总代价很低时，在调用线程按拓扑顺序执行，仅处理激活任务，不唤醒其余线程。它不同于前期交叉覆盖支持和昨日 GHDL TEXTIO 修复，是运行时调度优化。",
        why: "适合多线程 RTL 仿真中大量周期只有少量逻辑活动的团队。Linux/WSL CPU 源码构建，LGPL-3.0 或 Artistic-2.0；没有指定器件、综合资源或板上时序变化，也未给通用仿真加速倍率。固定设计、线程数、激励和 tracing 配置做墙钟时间/正确性对照；profiling 模式禁用此串行捷径，测试也可用 VL_THREADS_SERIAL_COST=0 强制比较并行路径。",
        meta: ["LGPL-3.0 / Artistic-2.0", "CPU · 触发代价 / 调度", "仿真性能 ≠ FPGA Fmax"],
        source: "https://github.com/verilator/verilator/commit/96ccc7f432e84badd5f74d5f3d7ed9fe924f1aa4"
      },
      {
        category: "低成本机器人 / 强化学习",
        level: "OCT 15 MAIN BRANCH · 仿真验证",
        title: "Isaac Lab：BAM 舵机模型与 MicroDuck 平地/粗糙地形任务",
        summary: "将小型智能舵机的电压、摩擦、供电下垂、指令延迟及齿隙带入 Newton/MJWarp，提供 MicroDuck 14 舵机任务。维护者在 RTX 5090、4096 环境的特定测试中，合并模型变化通知后 step 中位数由 20.8ms 降至 15.9ms；这不是所有机器人任务的加速结论。",
        why: "适合低成本双足 sim-to-real 研究，区别于昨日 G1 远程实机配方。BSD-3-Clause 代码，USD/舵机辨识数据需按各自许可与来源核对；要求 Newton+MJWarp，CPU MuJoCo/PhysX 不支持这套驱动。维护者给出记录摆运动与模型对照、仿真回放及边界测试，但没有新增 MicroDuck 实机行走成功率，也未给最低显存、完整 BOM 或新增训练权重。现有 checkpoint 能运行不等于动力学完全等价，更不等于可直接上机。",
        meta: ["BSD-3-Clause（代码）", "Newton / MJWarp · RTX 5090 验证", "仿真 / 记录轨迹对照 · 非新增实机结果"],
        source: "https://github.com/isaac-sim/IsaacLab/commit/fd87722147bc3297ae33943044b21e0bbc15b838"
      },
      {
        category: "Agent 工具审批",
        level: "OCT 15 RELEASE · LangChain 1.4.6",
        title: "LangChain：逐工具调用暂停审批，附带响应 schema",
        summary: "HumanInTheLoopMiddleware 新增可选 interrupt_mode=per_call：每个被管控的调用单独暂停，审批按 interrupt ID 回答，并在保存前校验允许的决定及 Pydantic 参数。默认仍为 batched；LangGraph 下限升至 1.2.12，异步运行要求 Python≥3.11。",
        why: "适合实现审批卡片、文件写入/外发控制的 Agent 应用。MIT，CPU 可跑编排，模型 API 成本或本地推理算力另算；它不是权限沙箱或整批事务。原始 JSON schema 工具的编辑参数未获同等校验；一次恢复多个审批若部分无效，其他工具可能已执行，重试可能重复副作用。先在假工具上验证拒绝、编辑、恢复和幂等，不要用真实删除/发送操作试错。",
        meta: ["MIT", "逐调用审批 · 可选启用", "schema 校验 ≠ 沙箱 / 事务"],
        source: "https://github.com/langchain-ai/langchain/commit/ac2f5e355e74aa3da53fcd0e7c5aec9d3ba00ccd"
      },
      {
        category: "LLM 推理服务",
        level: "OCT 15 MAIN BRANCH · 兼容性变化",
        title: "vLLM：移除 Medusa 与 MLP speculator 支持",
        summary: "主分支删除这两类推测解码模型、配置及相关测试/文档路径。重点不是新增跑分，而是已有部署可能需要迁移；与前期 Granite 接入 EAGLE3 / DFlash 是不同进展。",
        why: "适合仍在使用这两类 draft/speculator 配置或跟随 main 自动构建的服务维护者。Apache-2.0，主要面向 Linux 与支持的加速设备；显存/量化由基础模型和替代方法决定，删除本身没有吞吐收益证明。升级前检索配置及模型架构，固定可工作的旧版本做回滚基线，再评估受支持方案的输出、接受率、P99 和显存；不要把旧教程直接套到新主分支，也不要误以为现有稳定版已全部删除。",
        meta: ["Apache-2.0", "推测解码 · 移除兼容路径", "主分支 · 先审查配置再升级"],
        source: "https://github.com/vllm-project/vllm/commit/8530aed2b78a19eb00e242031c22bb78d615eea2"
      },
      {
        category: "本地 LLM 推理",
        level: "OCT 14 MAIN BRANCH · 非今日发布",
        title: "llama.cpp：修复 CPU SET_ROWS 多线程转换缓冲越界",
        summary: "SET_ROWS 原按单任务规划临时缓冲，但混合图中每个线程都可能执行并使用自己的 F16→F32 转换行，导致线程 0 以外写出工作区；提交改为按线程数规划。它不是昨天 Ollama CUDA 内核移植，也不同于前期 FA 回退修复。",
        why: "适合维护 CPU 推理、自定义 GGML 图和多线程部署的人。MIT，普通 CPU 即可复现相关路径；RAM 与量化取决于模型，补丁不代表更低内存或普遍加速。没有 CVE、利用性或影响全部模型的证据，不将其夸大为已确认远程漏洞。固定提交，用相同模型和图比较单/多线程结果，并在开发构建中配合内存检查；确认发行构建包含补丁后再推广。",
        meta: ["MIT", "CPU · F16→F32 · 工作缓冲", "正确性修复 · 非通用性能更新"],
        source: "https://github.com/ggml-org/llama.cpp/commit/5cdadfc326163ed1fa66cf609fb1761f7928900c"
      }
    ],
    deepDive: {
      title: "逐工具审批：真正难的是恢复后的副作用，而不是弹出确认框",
      text: "事实：LangChain 的 per_call 把审核对象从整轮数组改成有独立 ID 与响应 schema 的工具调用，Pydantic 工具的错误编辑可在保存前拦截；未被管控的工具仍可能立即执行。判断：这对可靠 Agent 比再多一个演示更重要，因为审批、执行和重试的边界终于可以独立测试。局限：多条审批一起恢复时，某条校验失败不保证其余工具尚未执行，整批重试可能造成重复发送或重复写入；原始 JSON schema 的编辑校验也有缺口。下一步：先用只记录日志的假工具，覆盖批准/拒绝/错误编辑/断线恢复，客户端先校验 schema，必要时逐个回答；真正有副作用的工具再加幂等键和执行审计。它仍不替代最小权限、工作区隔离、超时或回滚。",
      source: "https://github.com/langchain-ai/langchain/commit/ac2f5e355e74aa3da53fcd0e7c5aec9d3ba00ccd"
    },
    noise: "判断：把“低内存视频超分”或“轻量 VAE”读成免费画质/速度升级，可能高估进展。RTX VSR 集成的主要新意是分段 I/O 与工作流，算法与模型仍来自 NVIDIA，SDR 8-bit 和磁盘成本都要考虑；LightVAE 接入尚无统一端到端基准。机器人方向同理：更细的舵机建模与仿真回放不是新增实机行走证明。本期不把旧论文、演示或 README 最近被抓取的时间当成今天发布。"
  },
  {
    date: "2026-10-14",
    label: "OCT 14",
    pulse: "今天更值得动手的不是新模型榜单，而是已有工具变得更可控：FLUX2 缓存兼容、ComfyUI 正式版、常数乘法综合优化，以及机器人远程推理的等待与故障边界。已浏览 GitHub Daily / All languages，并核对过去 24–72 小时的一手更新；日期按北京时间，研究截止 10 月 14 日 21:38。8 项均可本地安装或部署组件，但包含研究级代码及需要额外机器人硬件的方案。",
    metrics: [
      { value: "8", label: "今日信号" },
      { value: "8", label: "本地可部署" },
      { value: "1", label: "具身进展" },
      { value: "2", label: "FPGA / EDA" }
    ],
    items: [
      {
        category: "扩散模型工具链",
        level: "OCT 14 MAIN BRANCH · 缓存兼容",
        title: "Diffusers：MagCache 接入 FLUX2 / Klein，参数仍需重校准",
        summary: "注册 FLUX2 的双流/单流模块，并修复文本与图像拼接后缓存残差形状不匹配的问题；新增模型及两类管线测试。相较昨日 SANA-WM 接入，这是现有图像模型的推理缓存进展。",
        why: "适合已有 FLUX2 本地工作流的开发者。MagCache 以复用残差跳过计算换速度，可能损失质量；随包的 FLUX_MAG_RATIOS 来自 FLUX.1，不能直接当 FLUX2 参数。Python/PyTorch，代码 Apache-2.0，权重许可、显存和量化另取决于 checkpoint；此次没有消费级 GPU 加速倍率。固定模型/调度器重新校准，比较同 seed 的细节、耗时和显存；FirstBlockCache 的同类问题仍留待后续处理。",
        meta: ["Apache-2.0（代码）", "主分支 · 需模型专用校准", "无通用速度/画质保证"],
        source: "https://github.com/huggingface/diffusers/commit/7c6eb783060f82cd912fb5f51eb204810cf71f66"
      },
      {
        category: "图像生成 / 工作流",
        level: "OCT 14 RELEASE · 0.40.0",
        title: "ComfyUI 0.40.0：原生 LoRA 栈、相机信息节点与资产流程",
        summary: "正式版收录原生 LoRA stack loader、CreateCameraInfo / CameraAngle、EXR 输出预览及多项低显存修复。昨日只有 NVIDIA ARM64 便携包构建合入，今天新增的是可固定版本的正式发行；本期不重复把该打包改动作为独立新闻。",
        why: "适合日常本地生图与节点工作流作者。GPL-3.0；Windows/Linux/macOS 的 GPU 能力取决于后端，显存由模型、分辨率和 offload 决定，未给统一最低配置。建议备份环境与工作流，验证自定义节点和资产开关后再升级。Release 也包含 Partner Nodes：例如 Crystal Upscaler 是服务接入，不是附带可离线运行的超分权重；费用、数据上传和服务条款须另查。",
        meta: ["GPL-3.0", "正式版 · LoRA / 相机 / EXR", "本地节点与外部 API 须区分"],
        source: "https://github.com/Comfy-Org/ComfyUI/releases/tag/v0.40.0"
      },
      {
        category: "FPGA / 综合优化",
        level: "OCT 13 RELEASE · 非今日发布",
        title: "Yosys 0.70：mcm 将常数乘法改写为共享加法图",
        summary: "新增 mcm pass，把常数乘法单元改成共享的移位、加减网络；同时加入实验性 optbarriers、flatten/prep 的 barriers 选项，并移除 read_xaiger2。对 FIR、定点 DSP 和硬件加速的数据通路设计，值得专门做一次资源对照。",
        why: "ISC 许可证，普通 CPU 上可源码构建，Linux/WSL 适合复现实验，无需 GPU。mcm 可限制加法深度及搜索预算，但发布说明没有给出特定器件的 LUT/DSP/Fmax 改善，也未证明所有综合流程自动启用它。固定器件、约束与后端，对比启用/不启用后的等价性、资源和布局布线时序；已有脚本还要检查被移除的命令。",
        meta: ["ISC", "正式版 · 常数乘法共享", "器件收益需综合与布线实测"],
        source: "https://github.com/YosysHQ/yosys/releases/tag/v0.70"
      },
      {
        category: "FPGA / VHDL",
        level: "OCT 14 MAIN BRANCH · TEXTIO 修复",
        title: "GHDL：带前导零的负整数不再被 TEXTIO 读成正数",
        summary: "INTEGER READ 改为单独记住负号，避免 -012、-00012 等输入在累积遇到零后丢失符号；仍保留负向累积以支持 integer'low。新增 VHDL 2008/2019 下两个 READ 重载、边界值与剩余文本的回归用例。",
        why: "适合从文本喂入定点测试向量的 VHDL 用户，这是会影响期望值的正确性问题。GPL-2.0，CPU 本地仿真，无 GPU 要求；当前是主分支，不代表已进入你安装的稳定包。更新时要确认使用新构建的标准库，重跑含负数和前导零的数据集。此修复与 FPGA 器件支持、综合资源及板上时序无关。",
        meta: ["GPL-2.0", "VHDL 2008 / 2019 · std.textio", "主分支 · 标准库需匹配"],
        source: "https://github.com/ghdl/ghdl/commit/1e3c5ab06c9f712a52e343c7eb935a5623d42513"
      },
      {
        category: "具身智能",
        level: "OCT 14 MAIN BRANCH · G1 远程推理",
        title: "LeRobot：G1 + SONIC 给出远程推理与动作断粮契约",
        summary: "新增 Unitree G1 的 SONIC 配方：GPU 主机运行策略服务，G1 Jetson 保留解码器及 50Hz 底层控制，交换 64 维动作 token；等待时重发完整 token，首包前使用解码器中性 token 而非全零。与昨日 Lance 数据读取优化不同，这是 rollout 部署能力。",
        why: "维护者称配方经过硬件验证，但没有新任务成功率、跨网络延迟统计或成本清单。公开代码/配置及 nepyope/sonic_walk 权重引用可查，代码 Apache-2.0，权重与数据许可另核对；需 G1、Jetson、头部 RGB 相机及 CUDA GPU 主机，未给最低显存。示例仅容许动作缓冲断粮后保持最多 1 秒，随后故障退出；原始关节/其他 locomotion 控制器仍不支持。文档禁止把 token 插值当作安全回位，不能把这套接口等同于实机安全认证。",
        meta: ["Apache-2.0（代码）", "G1 / Jetson + GPU 主机 · RGB", "维护者报告实机验证 · 非安全保证"],
        source: "https://github.com/huggingface/lerobot/commit/8ce006c20e644612b2468e93bb6ab29c7f60eb68"
      },
      {
        category: "本地 LLM 推理",
        level: "OCT 14 MAIN BRANCH · CUDA 内核移植",
        title: "Ollama：将 MLX runner 的三类 Metal 自定义内核移到 CUDA",
        summary: "mamba2_scan、depthwise_conv_silu、gated_delta 及相关变体新增 CUDA 实现，替代此前 CUDA 上的图算子回退；一致性测试扩展到 Metal 与 CUDA，bf16 允许因归约顺序出现约一个 ULP 的差异。",
        why: "适合跟踪混合架构/递归模型 NVIDIA 推理的人。MIT，CUDA GPU 与兼容构建环境；这是 runner 内核改动，不是所有模型、系统或旧版二进制都自动加速。没有通用吞吐/显存数字，量化与内存仍取决于模型。先固定 commit，对比支持算子的模型输出、长上下文状态与 prefill/decode；不要把“移植完成”写成“已经证明更快”。",
        meta: ["MIT", "MLX runner · NVIDIA CUDA", "主分支 · 有一致性测试无统一倍率"],
        source: "https://github.com/ollama/ollama/commit/63b4f61ca926d382b9010e6e15aee93449eab2ac"
      },
      {
        category: "Python 工具链",
        level: "OCT 14 RELEASE · 0.13.1",
        title: "uv 0.13.1：优先关注卸载边界与并发环境修复",
        summary: "防止工具/托管 Python 卸载误删存储目录旁的无关文件，修复半写入 lockfile 可见、真实/符号链接路径的并发操作、与 cache clean 竞态等问题。相较 10 月 10 日收录的 0.13.0 默认 Python/ARM64 变化，今天的重点是环境可靠性。",
        why: "适合多项目、CI 和 Agent 同时操作 Python 环境的人；不是普通依赖更新。Apache-2.0/MIT，Windows/Linux/macOS 有预编译 CPU 包，无 GPU 门槛；RAM 随依赖解析规模变化。建议固定 Python 与 lockfile，在临时环境验证并发 sync、卸载路径及离线缓存，再升级共享环境。wheel-variants 仍属预览，不能当成所有 GPU wheel 已自动适配。",
        meta: ["Apache-2.0 / MIT", "跨平台 CPU 工具 · 正式版", "卸载边界 / 原子写入 / 并发"],
        source: "https://github.com/astral-sh/uv/releases/tag/0.13.1"
      },
      {
        category: "异步运行时",
        level: "OCT 14 RELEASE · 1.53.3",
        title: "Tokio 1.53.3：把唤醒移到锁外，修补暂停时间与 I/O 交互",
        summary: "DuplexStream 的唤醒/销毁和关闭 semaphore 时的唤醒改到锁外；修复 current_thread 上 I/O 唤醒任务导致暂停时间自动前进。新增 AsyncFd::register 系列并弃用旧构造接口，io_uring 的失败提交生命周期修复仍标为 unstable。",
        why: "适合 Rust 服务、并发库作者与使用暂停时间的测试；这是比热度更有价值的源码精读入口。MIT、CPU 本地编译，无显存要求，平台与功能受 feature/目标系统约束。比前期 1.53.2 新增的是上述具体路径；更新后应跑关闭、取消、重入和模拟时钟测试，并审查 AsyncFd 迁移，不能据此承诺所有服务吞吐提升。",
        meta: ["MIT", "Rust · AsyncFd / semaphore / I/O", "正式版 · io_uring 部分仍 unstable"],
        source: "https://github.com/tokio-rs/tokio/releases/tag/tokio-1.53.3"
      }
    ],
    deepDive: {
      title: "Yosys mcm：把常数乘法看成可共享的数据流图",
      text: "事实：0.70 的 mcm 将常数乘法改写成共享移位/加减图，默认最大加法深度为 3，并提供最小估算收益和搜索预算选项。直观上，同一个 x 的多个常数倍可以复用中间结果，而非各自独立实现；这对 FIR 系数组尤其值得试。判断：长期价值在于把算术重构变成可复现的编译优化，而不只是手写移位技巧。局限：加法数量只是代价模型，真实器件还有 DSP 映射、扇出和布线代价，较少的算子未必带来更高 Fmax。下一步：挑一个已有定点 FIR，固定位宽、截断/溢出语义、器件和时钟，保留原流程与 mcm 对照；先做等价验证，再比较 LUT/FF/DSP、关键路径和布局布线结果，改变 depth 检查面积与时序的取舍。本期没有可核验的跨器件收益百分比，不补想象数字。",
      source: "https://github.com/YosysHQ/yosys/blob/v0.70/passes/techmap/mcm.cc"
    },
    noise: "判断：把“新增后端/缓存/节点”直接当成免费性能升级，容易高估进展。FLUX2 缓存仍需重新校准且可能影响画质，Ollama CUDA 内核移植未提供统一加速数字，ComfyUI 的 Partner 超分节点也不等于离线开源模型。今天未核验到足够强的独立离线超分新发布，不凑数；榜单项目仍需回到原仓库核对，精选列表或演示不构成可靠性背书。"
  },
  {
    date: "2026-10-13",
    label: "OCT 13",
    pulse: "今天的信号是“控制与复现”走到台前：视频生成接入相机轨迹控制，Windows ARM64 获得新的视觉工作流打包路径，机器人数据与柔性物体仿真更具体；但实验室跑通、主分支合入和消费级机器可用，仍是三件不同的事。日期按北京时间，研究截止 10 月 13 日 11:49；从 GitHub Daily / All languages 出发，以下按一手提交与 Release 筛选，而非热度排名。",
    metrics: [
      { value: "7", label: "今日信号" },
      { value: "7", label: "本地可部署" },
      { value: "2", label: "具身进展" },
      { value: "1", label: "FPGA / EDA" }
    ],
    items: [
      {
        category: "图像 / 视频生成",
        level: "OCT 13 MAIN BRANCH · 尚未正式发布",
        title: "Diffusers：SANA-WM 相机控制图生视频管线合入",
        summary: "新增 SANA-WM 管线与 1.6B Transformer：输入图像、提示词及相机动作/内参，先用带相机条件的线性注意力生成，再交给 LTX-2 分块细化。相较昨日 Anima 模块化去噪修复，这是新的可控视频模型接入。",
        why: "适合研究视角控制与视频工作流。维护者报告 H100 80GB、CPU offload 的 81 帧端到端 smoke test；没有消费级 GPU 最低显存或统一速度/画质基准。代码 Apache-2.0，SANA-WM 与 LTX-2/Gemma 权重许可须另查；Python/PyTorch/CUDA/Triton 路径应固定提交，先跑短片并记录显存、内存与磁盘占用，不应把 1.6B 主干当成整管线大小。",
        meta: ["Apache-2.0（代码）", "H100 80GB 验证 · bf16 / CPU offload", "消费级显存下限未给出"],
        source: "https://github.com/huggingface/diffusers/commit/1628cb1c331741b64f67c97209ab49018e71ac70"
      },
      {
        category: "图像生成 / 工作流",
        level: "OCT 13 MAIN BRANCH · 打包流程新增",
        title: "ComfyUI：新增 Windows NVIDIA ARM64 便携包构建",
        summary: "发布工作流加入 ARM64 架构参数、Windows 11 ARM runner 和 NVIDIA ARM64 依赖缓存，计划打包嵌入式 Python 3.14.8，并使用 NVIDIA 提供的 PyTorch nightly 源；不是普通 x64 包换个文件名。",
        why: "适合评估 Windows ARM64 + NVIDIA 组合上的本地视觉生成。此次证据是构建流程合入，尚不能保证对应稳定成品或所有自定义节点已验证；它也不等于 Snapdragon Adreno/NPU 支持。GPL-3.0 代码，显存/内存由模型决定，未提供新平台最低配置或性能基准。先核对实际 artifact、驱动和 torch wheel，再在独立目录测试最小工作流，暂不迁移生产环境。",
        meta: ["GPL-3.0", "Windows ARM64 · NVIDIA", "PyTorch nightly · 节点兼容性待测"],
        source: "https://github.com/Comfy-Org/ComfyUI/commit/d0ef06b6f6a5a6d9c5e861a438ae2eb4acf0aaaa"
      },
      {
        category: "本地 LLM 推理",
        level: "OCT 13 PRE-RELEASE · 新增 CUDA 修复",
        title: "llama.cpp b11576：避免特定无缓存注意力回退",
        summary: "在 no-cache attention 路径将 mask 与 K/V 维度补齐到 256 的倍数，处理 CUDA Flash Attention 在 head size 512 下的约束；此前部分 token 长度会走回退路径，单 token 自动探测还可能关闭 FA。与昨日 Hexagon IM2COL_3D 是不同进展。",
        why: "适合维护相关模型或 CUDA 推理路径的人，不是所有 GGUF 模型普遍提速。MIT、预发布构建；项目支持多平台，但此次修复的收益限定于特定 CUDA/no-cache 形状。量化与所需显存取决于具体模型，无统一硬件或加速数字。固定模型、输入长度和 -fa 设置，对比日志中的实际后端、输出一致性与延迟，再决定升级。",
        meta: ["MIT", "CUDA · no-cache · head size 512", "预发布 · 非通用加速结论"],
        source: "https://github.com/ggml-org/llama.cpp/releases/tag/b11576"
      },
      {
        category: "FPGA / SystemVerilog",
        level: "OCT 13 MAIN BRANCH · 功能覆盖增强",
        title: "Verilator：交叉覆盖支持 with 条件筛选",
        summary: "新增 cross cover 的 with filter 支持与回归用例，可按覆盖点值组合筛选 bins，并检查不合法类型。相较昨日复杂左值 NBA 修复，今天补的是验证表达能力；读取非整数覆盖点值等情况仍会提示不支持。",
        why: "适合使用 SystemVerilog covergroup 的 FPGA/RTL 验证团队，可减少把大量无关组合纳入覆盖目标的手工处理。Linux/WSL 源码构建，许可证 LGPL-3.0 或 Artistic-2.0；这是仿真覆盖功能，不改变器件支持、综合资源或时序。建议固定 commit，用最小 cross/ignore_bins 用例核对覆盖率及警告，再与既有仿真器和完整 testbench 比较。",
        meta: ["LGPL-3.0 / Artistic-2.0", "SystemVerilog covergroup", "仿真覆盖 ≠ 综合/时序"],
        source: "https://github.com/verilator/verilator/commit/b8e7f1e4b508f7827894784145cf52cffc3d08d5"
      },
      {
        category: "具身智能 / 数据集",
        level: "OCT 12 MAIN BRANCH · 非今日发布",
        title: "LeRobot：Lance RGB 按批解码，控制中间内存",
        summary: "同一视频文件的多样本请求先去重帧索引，再批量解码、分发回样本；中间解码按最多 64 帧、估算 64MiB 分块，并保留时间戳容差检查。单样本请求走低开销路径。相较 10 月 9 日 GPU 图像变换，这是上游数据读取优化。",
        why: "适合用 Lance 格式多相机/时序数据训练策略的人；无需实体机器人，RGB 来自录制数据。Python/PyTorch、Apache-2.0，训练 GPU 和 RAM 取决于策略/批大小。64MiB 不是整个进程内存上限：并发文件、最终输出及 decoder 内部内存不计入预算；没有公开吞吐倍率或新实机成功率。先用自己的数据比较 DataLoader 吞吐、RSS 和帧/时间戳一致性。",
        meta: ["Apache-2.0", "Lance · RGB 批量读取", "数据管线 · 无新增实机验证"],
        source: "https://github.com/huggingface/lerobot/commit/24f15b92b556cb861ca65e989462e23505a701bd"
      },
      {
        category: "具身智能",
        level: "OCT 13 MAIN BRANCH · 仅仿真",
        title: "Isaac Lab：双 Franka 解鞋带任务与柔性接触仿真",
        summary: "新增双 Franka 任务，将 MJWarp 刚体与 VBD 绳索通过 ADMM 耦合，提供 14 维相对 TCP/夹爪动作、64 维观测、接触信号和 RSL-RL PPO 配置。验证覆盖 7 种鞋型短步数 GPU smoke test、有限观测/奖励与重置隔离。",
        why: "适合研究双臂协作与柔性物体操纵。当前是仿真状态/接触观测，没有实体 Franka、真实相机测试、完整训练成功率或现成策略权重。额外 USD 鞋/绳资产不在仓库内，永久托管仍待补齐；缺资产时 smoke test 会跳过。BSD-3-Clause 代码，资产许可另核对；需 Newton 1.7.0.dev0 及 GPU 环境，未给出最低显存或实机成本，不建议直接采购硬件复现。",
        meta: ["BSD-3-Clause（代码）", "双 Franka · Newton / MJWarp / VBD", "资产外置 · 无实机结果"],
        source: "https://github.com/isaac-sim/IsaacLab/commit/4d4eb449186ab0f7b3e59d2eef9604486339b62b"
      },
      {
        category: "编码 Agent",
        level: "OCT 13 RELEASE · 含昨日版本进展",
        title: "OpenHands 1.27.1：修复 Docker 组件缺失，1.27 引入本地 ACP Agent",
        summary: "1.27.1 修复 Docker 包缺失 MARS web bridge 模块；昨日 1.27.0 已加入本地 OpenCode/Pi ACP Agent、由 Agent 提供模型列表，以及 mock-LLM 端到端流程对 DeepSeek 的核验与差距记录。相较昨日事件失败展示修复，今天有正式发行与新的本地接入方式。",
        why: "适合把不同编码 Agent 接入同一工作流的人。MIT；本地应用/容器不要求本地 GPU，但模型 API 有成本，改用本地推理需另配算力。发行和真实模型测试不等于任意任务可靠或自动隔离；先在一次性工作区验证工具权限、容器挂载、拒绝操作、超时恢复和 Git 回滚，避免直接给凭据或重要目录。1.27.0 与 1.27.1 的原始说明均可由该版本页导航查看。",
        meta: ["MIT", "本地 ACP / Docker", "模型费用与隔离需单独验证"],
        source: "https://github.com/OpenHands/OpenHands/releases/tag/v1.27.1"
      }
    ],
    deepDive: {
      title: "SANA-WM：可控视频真正的工程门槛在第二阶段",
      text: "事实：主干用线性注意力及相机条件生成视频，默认 LTX-2 refiner 按 3 帧块、有限 KV 历史细化，避免把整段视频一次性送入与训练不符的全序列路径；还支持分块保存状态以便中断恢复。1.6B 仅描述第一阶段，细化模型、Gemma 文本编码器与 VAE 仍有很大的加载成本，断点保存的 KV 也可能占数 GB。判断：最有长期价值的是把相机控制、滑窗细化和恢复状态变成可检查接口，而非又一个视频演示。局限：目前证据是高端 GPU smoke test，不能推出 24GB 显卡可顺畅跑，也不能推出物理一致性或机器人闭环可用。下一步：固定提交，先生成 81 帧短片，逐阶段记录加载时间、峰值 RAM/VRAM、细化耗时；比较相同 seed 下不同轨迹的相机响应，再测试中断恢复与不中断结果是否一致。",
      source: "https://github.com/huggingface/diffusers/commit/1628cb1c331741b64f67c97209ab49018e71ac70"
    },
    noise: "判断：把“世界模型”名称或相机可控视频直接等同于可交互、物理可靠的机器人环境，可能高估了能力。本期 SANA-WM 证明的是管线接入和生成 smoke test；双 Franka 证明的是仿真运行与数值检查。二者都尚不足以证明长时物理一致性、策略泛化或实体任务成功。今天未找到足够扎实的超分新发布，不用旧项目凑数；7 项“本地可部署”也包含研究级源码，绝不意味着普通电脑都能运行。"
  },
  {
    date: "2026-10-12",
    label: "OCT 12",
    pulse: "今天值得关注的改动集中在可复现与正确性：视觉生成补齐模块化去噪路径，端侧推理扩展 Hexagon 3D 卷积算子，机器人策略联调给出明确的仿真验证边界，仿真器、Agent 和服务端也继续修复会悄悄改变结果的状态问题。",
    metrics: [
      { value: "7", label: "今日信号" },
      { value: "7", label: "本地可部署" },
      { value: "1", label: "具身进展" },
      { value: "1", label: "FPGA / EDA" }
    ],
    items: [
      {
        category: "图像 / 视频生成",
        level: "OCT 12 MAIN BRANCH · 尚未正式发布",
        title: "Diffusers：Anima 的双文本编码器输出可进入独立去噪模块",
        summary: "主分支为 Anima 的 Qwen/T5 正负提示输出显式标记 denoiser 输入字段，并修正不带 VAE 时的比例属性访问；新增模块化管线测试覆盖独立 core denoising。相较 10 月 10 日的 LoKr 适配器支持，这是新的模块组合正确性进展。",
        why: "适合拆分文本编码、去噪和 VAE 的工作流作者，而不是普通用户必须立即升级的画质突破。提交只证明接口和测试得到修复，没有统一速度、显存或生成质量结论；Python/PyTorch 本地运行，硬件门槛取决于 Anima 模型权重、精度和分辨率。建议固定提交，对比整管线和拆分管线在同一 seed 下的输出与峰值显存。",
        meta: ["Apache-2.0", "Python / PyTorch", "主分支 · 模块化管线测试"],
        source: "https://github.com/huggingface/diffusers/commit/e1a6c67dc724e7c1a5ae8eb0c1964c9f47325217"
      },
      {
        category: "端侧 LLM 推理",
        level: "OCT 12 PRE-RELEASE · 相较 10/11 有新增",
        title: "llama.cpp b11560：Hexagon 后端加入 IM2COL_3D",
        summary: "每日预发布版为 Snapdragon Hexagon NPU 路径加入 3D IM2COL，并调整 DMA 双缓冲、非连续 view 与旧版设备的 FP16 转换和循环内 spill；这是端侧多维算子覆盖的进展。昨天收录的是 llama-server 的 slot 并发修复，改动范围不同。",
        why: "对在支持 Hexagon 的 Snapdragon 设备上跑含 3D 卷积或相关视觉/视频算子的模型开发者有直接意义；不能据此推断普通文本 LLM 普遍加速。发布页提供 Android arm64 与 Linux arm64 Snapdragon 构建，但没有跨芯片吞吐和能耗基准。内存取决于模型与量化；应固定模型、输入形状和设备，对比回退 CPU 的结果、延迟、功耗和内存。",
        meta: ["MIT", "Android / Linux arm64 Snapdragon", "Hexagon NPU · 预发布"],
        source: "https://github.com/ggml-org/llama.cpp/releases/tag/b11560"
      },
      {
        category: "具身智能",
        level: "OCT 12 MAIN BRANCH · 仿真验证",
        title: "Isaac Lab：GR00T N1.5 改用隔离环境与本机策略服务完成 rollout",
        summary: "维护者将 GR00T N1.5 的转换、训练和推理放入独立、固定版本的 Python 3.12 环境，Isaac Lab 通过 localhost 策略服务与轻量客户端连接，规避 NumPy、Transformers 和 Hugging Face Hub 的依赖冲突；新增超时、协议和有界 rollout 测试。",
        why: "这是具身项目少见的具体复现证据：在 RTX 6000 Ada 与 Isaac Sim 6.1 上，维护者验证了八帧数据转换、公开 G1 数据集的两步训练及 checkpoint 恢复、真实推理返回有限动作，以及 50 秒仿真 rollout。这里的 G1 是仿真/公开数据平台；没有实体 G1 测试，较长 rollout 也未成功放置物体。新基线未完整重跑，Blackwell 未测；传感器依赖仿真相机，算力门槛是高端工作站 GPU，权重/数据许可还需分别核对。",
        meta: ["BSD-3-Clause（Isaac Lab）", "Isaac Sim 6.1 · RTX 6000 Ada", "仿真通过 ≠ 实机成功"],
        source: "https://github.com/isaac-sim/IsaacLab/commit/7b0d3ab655688a0228ead0c0792c6466a17dd76e"
      },
      {
        category: "FPGA / SystemVerilog",
        level: "OCT 12 MAIN BRANCH · 相较 10/11 有新增",
        title: "Verilator：修正可挂起进程中数组元素结构体成员的 NBA",
        summary: "继昨天修复整块 unpacked array 的 nonblocking assignment 后，新提交继续处理数组元素下的 struct member 选择，按 IEEE 1800-2023 的执行时选择语义捕获索引，并加入专门的 SystemVerilog 回归用例；同一窗口还修复过度激进的 DFG peephole 模式。",
        why: "适合使用 fork、可挂起任务和复杂左值的 RTL 验证团队，能减少仿真结果与其他工具不一致的风险。它仍是主分支修复，不是综合或 FPGA 实现结论，因此无器件时序/资源数字；应固定 commit，跑最小复现及完整 testbench，并与另一仿真器比较事件顺序和最终值。",
        meta: ["LGPL-3.0 / Artistic-2.0", "SystemVerilog 仿真", "主分支 · 带回归用例"],
        source: "https://github.com/verilator/verilator/commit/d748ed144cd8b64e836f5e2f184ca517b45f41a8"
      },
      {
        category: "编码 Agent",
        level: "OCT 12 MAIN BRANCH · 失败状态",
        title: "OpenHands：被拒绝或报错的动作不再在事件分组中失踪",
        summary: "前端事件分组现在能正确呈现 rejected 和 errored action，相关消息、导出 transcript 与 UI 处理一并调整，并新增多层测试。相较 10 月 9 日的验证清单，这次直接改善操作者检查失败步骤时看到的证据。",
        why: "对需要审阅 Agent 命令和工具调用的人，这关系到能否看到失败、拒绝与后续恢复的完整链条；它不是新的权限沙箱或自动回滚。仍需在隔离工作区中运行，核对密钥、网络和命令权限，并在自己常见的拒绝、超时、工具错误场景下检查事件顺序与导出记录。当前是主分支提交，正式安装包可能尚未包含。",
        meta: ["MIT", "本地 / Docker / 远端后端", "主分支 · 事件审计"],
        source: "https://github.com/OpenHands/OpenHands/commit/efa2e78a47ee606cdb3029f0b584e3990b1a8cbc"
      },
      {
        category: "LLM 推理服务",
        level: "OCT 12 MAIN BRANCH · 分布式正确性",
        title: "vLLM：接收端先持有共享内存缓冲区，再释放读取槽",
        summary: "分布式消息队列修正 out-of-band buffer 的生命周期，避免读取槽被回收后接收端仍引用可复用的共享内存；提交新增多进程广播和环形缓冲区重复利用测试。昨天的 MiniMax-M3 稀疏注意力优化与此属于不同层面的改动。",
        why: "适合多进程、多 GPU 推理服务维护者；此类错误可能只在并发压力下表现为内容损坏或偶发失败。主分支修复没有端到端吞吐声明，也不改变模型显存基本需求；应固定版本，以大 tensor、连续 ring 回收、不同进程启动方式做压力与一致性测试，再考虑在生产环境提前跟进。",
        meta: ["Apache-2.0", "Linux / 多进程 GPU 服务", "主分支 · 广播回归"],
        source: "https://github.com/vllm-project/vllm/commit/74f4404f58c0fb16821b34c16343486eeaf164a5"
      },
      {
        category: "数据库内核",
        level: "OCT 11 MAIN BRANCH · 近 24 小时",
        title: "Redis：模块线程与多 IO 线程并用时避免触发主线程断言",
        summary: "持有 RedisModule_ThreadSafeContextLock 的模块线程调用 CLIENT LIST、CLIENT KILL、ACL 等命令时，可能接触由 IO 线程管理的客户端并触发仅允许主线程暂停 IO 的断言。修复允许持有 GIL 的模块线程暂停/恢复相关 IO 线程，且新增多线程模块回归。",
        why: "这是自托管 Redis 使用模块和 io-threads>1 时的稳定性修复，不应误称为已发布的安全补丁。官方提交包含四 IO 线程下的 CLIENT、CONFIG、ACL、异步清理及 tracking 测试；生产采用仍要等稳定发布或自行固定 commit 编译、运行原有模块回归。Redis 当前仓库许可证需按实际版本和分发方式核对，普通单线程部署不受这一具体崩溃路径影响。",
        meta: ["源码许可按版本核对", "模块线程 + io-threads>1", "主分支 · 非正式发布"],
        source: "https://github.com/redis/redis/commit/7939a8b204f03033d7cd8a54cbd81c35dc7a380e"
      }
    ],
    deepDive: {
      title: "今日深挖：GR00T N1.5 与 Isaac Lab 的接口，终于有可检查的复现边界",
      text: "这次修复没有宣称新策略能力，而是把两个依赖冲突的生态拆成独立 Python 环境，再用 localhost 策略服务传动作。价值在于研究者可以分别验证数据转换、训练、checkpoint、协议超时和仿真 rollout，定位失败究竟来自环境、传输、模型还是控制器。维护者报告的 RTX 6000 Ada/Isaac Sim 6.1 验证只覆盖八帧数据、两步训练和最长 50 秒仿真；策略没有完成放置任务，也没有实体机器人测试。下一步应先按固定修订复现公开 G1 数据与仿真动作，再延长 rollout、记录成功率与失败轨迹；只有补齐控制调参、真实传感器映射和实体安全边界后，才谈实机部署。",
      source: "https://github.com/isaac-sim/IsaacLab/commit/7b0d3ab655688a0228ead0c0792c6466a17dd76e"
    },
    noise: "判断：今日 Trending 的 airllm 主打在有限显存上运行很大参数量模型，方向值得观察，但仅凭参数规模和榜单热度无法判断交互速度。分层卸载可能把瓶颈转移到内存、磁盘和 PCIe；在固定硬件上取得首 token、持续 tokens/s、功耗和质量数据前，不宜把‘能载入’等同于‘能日常使用’。"
  },
  {
    date: "2026-10-11",
    label: "OCT 11",
    pulse: "今天的强信号不是更大的模型，而是本地工具开始修补真实使用中的数据迁移、并发上下文、显存余量、GPU 兼容和终端安全边界；可部署性正在从‘能跑’转向‘不会悄悄跑错或破坏旧环境’。",
    metrics: [
      { value: "8", label: "今日信号" },
      { value: "8", label: "本地可部署" },
      { value: "0", label: "具身进展" },
      { value: "1", label: "FPGA / EDA" }
    ],
    items: [
      {
        category: "图像 / 视频生成",
        level: "OCT 11 ALPHA RELEASE",
        title: "InvokeAI 7 alpha 2：GGUF 视觉模型、AMD ROCm 10 与显存预留一起推进",
        summary: "新版支持 krea2 Q8_CR、Ideogram 4 与 ERNIE-Image 的 GGUF transformer，补强 MiniMax H3 与 LTX-2 视频输入，引入 reserve_vram_gb 为中间张量预留显存；多用户部署可改用 MySQL/MariaDB，AMD 路径升级到 ROCm 10。",
        why: "它对想在本机或工作站整合 FLUX、GGUF 图像模型与视频工作流的人很有吸引力，但仍是明确标注会坏的 alpha。v7 数据库迁移不可逆，v6 无法重新打开；官方要求使用全新的 root 目录，虽然迁移前会备份，也不应拿唯一素材库试。显存门槛仍取决于模型、量化、分辨率与缓存，reserve_vram_gb 只是避免 OOM 的调度余量，不会降低模型本体占用。",
        meta: ["Apache-2.0", "Windows / Linux / macOS", "新 root 测试 · 数据库单向迁移"],
        source: "https://github.com/invoke-ai/InvokeAI/releases/tag/v7.0.0-alpha.2"
      },
      {
        category: "本地 LLM 推理",
        level: "OCT 11 PRE-RELEASE · 相较 10/10 有新增",
        title: "llama.cpp b11552：修复固定 slot 请求污染正在生成的上下文",
        summary: "当请求指定一个忙碌的 id_slot 时，旧逻辑会在等待前仍更新该 slot 的 prompt cache；若 RAM cache 命中更好上下文，正在生成的请求可能继续在错误上下文上运行。新版让忙碌 slot 保持不动，后来的请求等待。",
        why: "这是多会话 llama-server 的正确性修复，比单次 tokens/s 更重要：错误可能不是显式崩溃，而是生成内容悄悄串上下文。相较昨天的 SYCL MXFP4 性能改动，这是新的服务端并发边界。发布仍是每日预发布，但提供 CPU、CUDA、ROCm、Vulkan、OpenVINO、SYCL、Snapdragon、iOS/Android 构建；生产用户应固定版本并用并发固定-slot、cache 命中和长上下文压力测试复现。",
        meta: ["MIT", "桌面 / 服务器 / 移动端", "并发正确性 · 预发布"],
        source: "https://github.com/ggml-org/llama.cpp/releases/tag/b11552"
      },
      {
        category: "本地 LLM 推理",
        level: "OCT 11 PRE-RELEASE · 0.40.3",
        title: "Ollama 0.40.3：暂停每次请求触发的后台模型升级检查",
        summary: "维护版暂停本地模型兼容性后台升级流程，因为它会给每个请求增加固定开销，在 embeddings 等高请求量场景尤其明显；同时移除启动 Claude/Codex 时已经过时的连接器与 service tier 警告。",
        why: "它适合用 Ollama 做本地 embedding 服务或高频 API 网关的人，改动针对请求路径开销，不代表单次生成内核变快。模型 RAM/VRAM 仍由模型大小、量化与上下文决定，Windows、Linux、macOS 均可用；这是预发布版，应比较升级前后的 QPS、P95/P99、冷启动与模型兼容，而不是只看交互聊天体感。",
        meta: ["MIT", "Windows / Linux / macOS", "高频请求路径 · 预发布"],
        source: "https://github.com/ollama/ollama/releases/tag/v0.40.3"
      },
      {
        category: "超分辨率",
        level: "OCT 11 MAIN BRANCH · TensorRT",
        title: "chaiNNer：修复 TensorRT 超分缓冲区类型与固定尺寸切片",
        summary: "主分支现在按 engine 实际输入/输出 tensor dtype 分配和转换 host buffer，避免 FP32 ONNX 以 FP16 构建时出现半尺寸缓冲区；固定 shape engine 改用精确 tile，并检查 set_input_shape，另对计算能力低于 7.5 或驱动低于 580 的 CUDA 13/TensorRT 包显式禁用。",
        why: "这直接影响本地 TensorRT 超分是否算对、是否在不支持的显卡上误启动。适合 NVIDIA RTX/Turing 及更新架构用户在隔离环境验证；它是主分支提交，不是正式 release，也没有统一画质或吞吐数据。应固定同一模型、tile、重叠和输入，比较输出像素、显存、耗时与边缘接缝；老 GPU 不应绕过新门槛强装。",
        meta: ["GPL-3.0", "NVIDIA · compute capability 7.5+", "TensorRT / CUDA 13 · 主分支"],
        source: "https://github.com/chaiNNer-org/chaiNNer/commit/45b6661af7f0fd4e35013e29cdc5a3650233f73e"
      },
      {
        category: "编码 Agent",
        level: "OCT 11 RELEASE · 1.19.0",
        title: "OpenCode 1.19.0：PTY 连接先验来源与 ticket，再查会话",
        summary: "核心修复调整 PTY 连接检查顺序，先验证 origin 与 ticket，再判断目标 PTY 是否存在；TUI 也停止自动安装更新，改为由用户执行 /update，且可显式升级到 OpenCode 2。",
        why: "对能执行本地命令的编码 Agent，终端连接的授权顺序和更新控制比新模型入口更重要。来源/ticket 校验减少未授权探测或连接的边界风险，手动更新也降低工作中途版本漂移；但这不是完整 sandbox。采用前仍要限制工作目录、网络、密钥和可执行命令，并验证失败后进程清理、文件回滚和会话恢复。",
        meta: ["MIT", "桌面 / 终端", "PTY 校验 · 手动更新"],
        source: "https://github.com/anomalyco/opencode/releases/tag/v1.19.0"
      },
      {
        category: "CLI / 终端",
        level: "OCT 11 SECURITY RELEASE",
        title: "fzf 0.74.5：修补 tmux 参数求值与可预测 FIFO",
        summary: "fzf-tmux 不再把附加布局尺寸交给 Bash 算术求值，避免命令执行或 tmux 参数注入；zsh completion 的 FIFO 改建在私有 mktemp -d 目录。版本还修复 tmux 3.8 popup、Unicode grapheme 截断、未知 escape sequence 与 reload 后 focus 事件。",
        why: "这是应优先于普通功能升级的终端安全修复，尤其适合把 fzf 集成进共享脚本、tmux 与 zsh 补全的人。fzf 是跨平台单二进制、无 GPU 需求；tmux 3.7 仍因上游崩溃问题会取消 zoom。升级后应回归自定义 --bind reload/focus、fzf-tmux 尺寸参数和 shell completion，不要继续信任来自外部输入的布局参数。",
        meta: ["MIT", "Linux / macOS / Windows", "两项 GHSA 安全修复"],
        source: "https://github.com/junegunn/fzf/releases/tag/v0.74.5"
      },
      {
        category: "LLM 推理服务",
        level: "OCT 11 MAIN BRANCH · 相较 10/10 有新增",
        title: "vLLM：MiniMax-M3 稀疏注意力 prefill 改用 E4M3 query",
        summary: "主分支更新 Blackwell sm100 的 MSA 依赖，让 MiniMax-M3 的 MSA prefill 以 E4M3 query 进入稀疏注意力，并补对应 kernel 测试；同一窗口还修复跨 KV cache group 的推测 block 预留。",
        why: "这是面向特定模型与 Blackwell 稀疏注意力路径的工程优化，不能外推为所有 vLLM 模型都加速。相较昨天 Granite 的 EAGLE3/DFlash 接口，这是新的 MiniMax-M3 与 KV cache 正确性进展。提交没有给出可泛化的端到端吞吐数字，适合已有 sm100 环境的服务团队固定 commit，测 prefill、decode、P99、显存、推测接受率与精度回归。",
        meta: ["Apache-2.0", "Linux / NVIDIA Blackwell", "主分支 · 模型专用优化"],
        source: "https://github.com/vllm-project/vllm/commit/2eb491e18b1ce5b8a25e4c88f32dbb5d028d525c"
      },
      {
        category: "FPGA / SystemVerilog",
        level: "OCT 11 MAIN BRANCH · 相较 10/10 有新增",
        title: "Verilator：修正 suspendable process 中整块 unpacked array 的 NBA",
        summary: "当可挂起进程或 fork 对整个 unpacked array 做 nonblocking assignment 时，旧 shadow-variable 策略的 pre 逻辑可能在恢复后覆盖新值；新版改用 unique flag 路径并加入回归。同一窗口还修复 descending $readmem/$writemem、按名 disable 的 function port 与参数特化命名内部错误。",
        why: "这对含协程式 testbench、fork/join 与数组 NBA 的 SystemVerilog 验证环境是明确语义修复。它仍是主分支、尚无正式 release；也没有综合、时序或 FPGA 资源数据，因为 Verilator 是仿真/编译器而非实现工具。应固定 commit 跑最小复现和完整回归，尤其比较数组更新时序与其他仿真器结果。",
        meta: ["LGPL-3.0 / Artistic-2.0", "SystemVerilog 仿真", "主分支 · 带回归测试"],
        source: "https://github.com/verilator/verilator/commit/87f76381f71c411811942d29ed4fb5877b623b5b"
      }
    ],
    deepDive: {
      title: "今日深挖：InvokeAI 7 的关键不是新模型，而是把不可逆迁移当成部署边界",
      text: "InvokeAI 7 alpha 2 同时加入 GGUF 视觉模型、ROCm 10、外部数据库和显存预留，表面上像一次功能堆叠；真正值得借鉴的是发布说明把数据库单向迁移、备份与独立 root 写成首要约束。生成工作台保存的不只是图片，还有模型登记、工作流、画板与索引，一次 alpha 迁移失败的代价远大于重新下载程序。reserve_vram_gb 也体现同一思路：不要把全部显存交给模型缓存，要给中间张量留出明确预算。下一步应复制少量真实项目到全新 root，记录迁移时间、数据库大小、模型扫描、峰值显存、失败恢复和 v6 备份还原；只有这些都通过，才考虑扩大测试范围。",
      source: "https://github.com/invoke-ai/InvokeAI/releases/tag/v7.0.0-alpha.2"
    },
    noise: "判断：今天 Trending 里的各类 agent skills / knowledge-work plugins 很醒目，但提示词、模板和精选技能集合本身不等于 Agent 具有权限隔离、可重复评测或失败恢复。它们可以作为工作流参考入口，只有回到具体工具与原仓库验证执行边界、版本、测试和数据来源后，才值得当成技术信号。"
  },
  {
    date: "2026-10-10",
    label: "OCT 10",
    pulse: "今天最清晰的趋势是‘优化开始贴近真实部署边界’：本地推理继续针对 Intel、Snapdragon 与推测解码补后端，生成工具把适配器兼容和采样阶段控制做细，Agent 与 Python 工具链则把评测原因、成本、签名和可复现升级放到功能之前。",
    metrics: [
      { value: "9", label: "今日信号" },
      { value: "9", label: "本地可部署" },
      { value: "0", label: "具身进展" },
      { value: "1", label: "FPGA / EDA" }
    ],
    items: [
      {
        category: "本地 LLM 推理",
        level: "OCT 10 PRE-RELEASE",
        title: "llama.cpp b11540：SYCL 的 MXFP4 MoE 不再逐值解码",
        summary: "今日预发布版为 SYCL 后端加入 MXFP4 MoE 的算术解码与权重重排，目标是减少低比特专家权重在执行时的解码开销；同时继续提供 Windows、Linux、macOS、iOS、Android，以及 CPU、Vulkan、CUDA、ROCm、OpenVINO、SYCL 和 Snapdragon CPU/GPU/NPU 的现成构建。",
        why: "最适合 Intel GPU/SYCL 上跑 MXFP4 MoE 的用户先做针对性 A/B，而不是所有 llama.cpp 用户无条件追每日构建。官方发布说明没有给出统一 tokens/s、功耗或质量数据；模型内存仍由参数量、量化、上下文和 KV cache 决定。它是预发布版，生产环境应固定 commit，并同时测首 token、生成吞吐、峰值内存与输出一致性。",
        meta: ["MIT", "Windows / Linux / macOS / 移动端", "SYCL MXFP4 · 预发布"],
        source: "https://github.com/ggml-org/llama.cpp/releases/tag/b11540"
      },
      {
        category: "图像生成适配器",
        level: "OCT 09 MAIN BRANCH · 近 24 小时",
        title: "Diffusers：Z-Image 与 Flux2/Klein 原生接入 LoKr",
        summary: "主分支新增 LyCORIS LoKr 权重转换、alpha/rank 缩放处理和 PEFT 注入路径，并把 checkpoint 格式测试落到 Flux2 与 Z-Image 的模型测试类；这让 Kronecker 分解适配器不必先手工改造成普通 LoRA。",
        why: "适合训练或分发 LoKr 的视觉模型作者，以及希望在标准 Diffusers 管线里复用社区适配器的人。它仍是主分支提交而非稳定 release，实际显存由基础模型、精度、分辨率和 offload 决定；合入代码只证明格式与加载路径被测试，不等于所有第三方权重都兼容，建议固定 commit 对比加载日志、输出和峰值显存。",
        meta: ["Apache-2.0", "PyTorch / PEFT", "主分支 · Z-Image / Flux2"],
        source: "https://github.com/huggingface/diffusers/commit/78bf2c6266668a1c7185b28053b807f786b6f34e"
      },
      {
        category: "图像 / 视频生成",
        level: "OCT 10 MAIN BRANCH · 尚未正式发布",
        title: "ComfyUI：潜空间操作可限定在去噪时间窗",
        summary: "LatentApplyOperationCFG 新增 start_percent 与 end_percent，可把潜空间操作只施加在指定去噪区间；同时加入 LatentOperationBlend，把两个 latent operation 按比例混合。当天还修复 MiniMax H3 单图解码，并让 Qwen3.5 图像输入可启用 MTP。",
        why: "这给工作流作者一个比‘全程开/关’更细的实验旋钮，适合把结构、颜色或引导操作限制在早期或后期采样阶段。它没有声称质量必然提升，也未给出显存增量；目前是主分支，Windows、Linux、macOS 用户应在副本工作流固定 commit，逐步扫描时间窗并保存 seed、耗时和输出对照。",
        meta: ["GPL-3.0", "Windows / Linux / macOS", "主分支 · 工作流级控制"],
        source: "https://github.com/Comfy-Org/ComfyUI/commit/e450673ef21ad87456c138f7cbd1332e296b91a9"
      },
      {
        category: "Agent 评测",
        level: "OCT 10 RELEASE · 1.15.27",
        title: "CrewAI：评测终于记录‘为何没有得出结论’",
        summary: "1.15.27 为评测加入停止原因、部署尝试前满足的条件，以及 crewai eval --models 的逐次成本与耗时；同时修复 GitHub loader 来源归属、SQLite flow 初始化争用和部分模型不应接收 stopSequences 的问题。",
        why: "对需要比较多个模型或复盘 Agent 失败的人，这些字段比一张总分榜更实用：无 verdict、超时或前置条件不足不应被混成模型质量差。框架可本地安装，但外部模型与工具仍带来费用和权限风险；新增记录不是隔离或回滚机制，仍需保存输入、工具调用、模型版本和副作用，并用预算上限验证失败路径。",
        meta: ["MIT", "Python · 本地编排", "成本 / 时间 / 停止原因"],
        source: "https://github.com/crewAIInc/crewAI/releases/tag/1.15.27"
      },
      {
        category: "LLM 推理服务",
        level: "OCT 10 MAIN BRANCH · 推测解码",
        title: "vLLM：Granite 接入 EAGLE3 / DFlash 辅助隐藏状态",
        summary: "Granite 模型实现开始暴露 EAGLE3 与 DFlash 所需的辅助隐藏状态，并接入相应模型接口，为这两类推测解码方法在 Granite 上工作补齐模型侧通路；同日还加入 Mamba-family 算子的可中断 CUDA Graph 路径。",
        why: "适合已经在 GPU 服务端部署 Granite、并愿意跟踪主分支做吞吐实验的团队。提交只补齐兼容能力，没有给出统一接受率或端到端加速数字；收益取决于 draft 配置、批量、序列长度和 GPU，显存还会增加。它不是消费级一键工具，应先在独立环境固定 commit，测接受率、P50/P99、吞吐、显存与输出一致性。",
        meta: ["Apache-2.0", "Linux / NVIDIA GPU 为主", "主分支 · 无通用加速结论"],
        source: "https://github.com/vllm-project/vllm/commit/46fb84c2d4ef1f89cf472c62b8c964819a9e512a"
      },
      {
        category: "Python 工具链",
        level: "OCT 10 RELEASE · 0.13.0",
        title: "uv 0.13.0：默认转向 Python 3.15，Windows ARM64 优先原生解释器",
        summary: "大版本把默认稳定 Python 从 3.14 提到 3.15，Windows ARM64 从优先 x86_64 模拟改为优先原生 aarch64；included constraints 中的 --require-hashes 现在会真正生效，缓存格式也为性能更新，升级后可能重新下载或构建依赖。",
        why: "适合维护跨平台 Python 环境的人，但这是需要先读迁移说明的升级。未 pin Python 的自动下载会改变，缺哈希的安装可能从成功变成失败，uv_build 上限也要允许 0.13；好处是 ARM Windows 更贴近端侧原生运行。建议先在 CI 固定 0.13.0 与 Python 版本，比较 lock、缓存重建、wheel 可用性和离线安装。",
        meta: ["Apache-2.0 / MIT", "Windows / Linux / macOS", "破坏性默认值 · 先 pin"],
        source: "https://github.com/astral-sh/uv/releases/tag/0.13.0"
      },
      {
        category: "Python 静态分析",
        level: "OCT 10 RELEASE · 0.17.0",
        title: "Ruff 0.17.0：发行二进制开始签名，默认规则与 Python 版本发生变化",
        summary: "macOS 与 Windows 发布包以及 Ruff wheels 现在带代码签名；默认 target 从 Python 3.10 调到 3.11，语法检查上限到 3.15，多条 datetimez 规则退出默认集，F406 进入默认集，JUnit 输出字段也发生变化。",
        why: "签名能改善企业 allowlist 与来源验证，但 0.17.0 不是透明升级：未显式配置 target-version 的项目、依赖默认规则集的 CI，以及解析 JUnit 的脚本都可能变。Ruff 本身是跨平台单二进制、无需 GPU；先固定版本运行一次全仓库检查，审查规则增减和基线差异，再更新 CI。",
        meta: ["MIT", "Windows / Linux / macOS", "已签名二进制 · 默认规则变化"],
        source: "https://github.com/astral-sh/ruff/releases/tag/0.17.0"
      },
      {
        category: "开发环境",
        level: "OCT 10 RELEASE · 相较 10/9 有新增",
        title: "mise v2026.10.7：工具可在 shell 提示符后静默自更新",
        summary: "相较昨天收录的 2026.10.5，新版让 activated shell 在检查到期后用后台进程更新启用 auto_update 的工具，并新增全局开关；下载改为内容寻址缓存、复用前重新校验哈希，并用 ETag/Last-Modified 做条件请求。",
        why: "这能减少 Claude、Node、Python 等全局工具长期漂移，但‘下一条命令自动用新版本’也扩大了不可预期升级面。精确版本、offline、CI、locked 与 minimum_release_age 仍会阻止自动移动；建议关键开发机默认关闭 global_auto，只对低风险工具开启，并用 lockfile、最小发布时间和 mise doctor 保留恢复路径。",
        meta: ["MIT", "Windows / Linux / macOS", "后台更新 · 可逐工具退出"],
        source: "https://github.com/jdx/mise/releases/tag/v2026.10.7"
      },
      {
        category: "FPGA / SystemVerilog",
        level: "OCT 10 MAIN BRANCH · 相较 10/9 有新增",
        title: "Verilator：继续修正 conditional case 与覆盖率边界",
        summary: "继昨天的 clocking block 修复后，主分支进一步处理 case item 中由三元条件生成的 X/Z 分支，并补回归用例；还修复 cover sequence 中 sampled value function 的内部错误、VPI range 对象泄漏，以及 iff=false 时不必要的覆盖率采样。",
        why: "这对包含复杂 case、SVA cover sequence 或长期 VPI 联调的 SystemVerilog 验证环境有直接价值，且相关变化带最小回归。它们仍未进入正式 release，也没有综合、时序和 FPGA 资源数据——Verilator 是仿真/编译工具，不是实现签核工具。建议固定 commit 跑自己的 testcase 与完整回归，再决定是否提前采用。",
        meta: ["LGPL-3.0 / Artistic-2.0", "SystemVerilog 仿真", "主分支 · 带回归测试"],
        source: "https://github.com/verilator/verilator/commit/c265bd444cd9307fad42f03b45068d7662c3adfc"
      }
    ],
    deepDive: {
      title: "今日深挖：MXFP4 MoE 的价值，取决于解码是否还在内存路径上",
      text: "llama.cpp 这次针对 SYCL 的改动把 MXFP4 专家权重的解码变成算术路径，并配合权重重排；长期价值在于低比特 MoE 的瓶颈不只来自矩阵乘，权重如何读取、解码并送入计算单元同样决定实际吞吐。它没有给出跨硬件基准，也只直接影响 SYCL/MXFP4 MoE，不能外推为所有 Intel GPU 或所有 GGUF 都变快。建议下一步在同一模型、量化、上下文和 batch 下，对比上一构建与 b11540 的 prompt/decode tokens/s、首 token、峰值内存、功耗和固定样本输出；只有性能提升且数值质量可接受，才把每日预发布提升为生产基线。",
      source: "https://github.com/ggml-org/llama.cpp/releases/tag/b11540"
    },
    noise: "判断：LiteLLM 今天进入 GitHub Trending，统一多模型网关的需求确实强，但榜单热度无法证明生产可靠性；其主分支仍在密集修正 hard 429、guardrail 阻塞和流式回放等边界。它值得进入候选清单，却不应只凭 stars 或 provider 数量直接放进关键链路，应固定发布版并对限流、重试、流式、审计与故障转移做压测。"
  },
  {
    date: "2026-10-09",
    label: "OCT 09",
    pulse: "今天最明显的趋势不是又多了一个大模型，而是性能、安全和可验证性继续下沉到运行时与工具链：推理插件开始处理稀疏注意力和 INT2 MoE，机器人训练把图像增强搬上 GPU，Agent 与 EDA 项目则用可复现测试替代单纯演示。",
    metrics: [
      { value: "8", label: "今日信号" },
      { value: "8", label: "本地可部署" },
      { value: "1", label: "具身进展" },
      { value: "1", label: "FPGA / EDA" }
    ],
    items: [
      {
        category: "本地 LLM 推理",
        level: "OCT 09 RELEASE",
        title: "ONNX Runtime CUDA Plugin EP 0.3.0：稀疏注意力与 INT2 MoE 进入插件层",
        summary: "CUDA Plugin EP 新增 Qwen4-Exp QSA、DeepSeek V4 CSA 的稀疏注意力与索引算子，支持 packed continuous batching、更多分页推测解码路径，以及统一 INT2 和混合 INT2/INT4 的 QMoE 执行；Blackwell 消费卡上的 MXFP4 路径也得到改进。",
        why: "它适合正在把新模型结构接入 ONNX Runtime 服务端的人，而不是普通桌面用户的一键升级。插件最低兼容 core 1.24.4，但官方明确建议与本版匹配的 1.31.0 从同一 revision 构建；contrib-op schema 不一致可能静默算错或崩溃。需要 NVIDIA CUDA，具体显存仍由模型、KV cache、批量与量化决定，发布说明没有给出通用端到端吞吐结论。",
        meta: ["MIT", "NVIDIA CUDA", "core / plugin schema 必须匹配"],
        source: "https://github.com/microsoft/onnxruntime/releases/tag/plugin-ep-cuda/v0.3.0"
      },
      {
        category: "图像 / 视频生成",
        level: "OCT 09 MAIN BRANCH · 尚未正式发布",
        title: "ComfyUI：LoRA 可以逐层替换注意力配置",
        summary: "主分支允许 LoRA 覆盖模型的 per-layer attention 配置，可让 turbo LoRA 在部分或全部层选择不同注意力实现；同一时间段还修复了 Qwen 2.1 低显存路径、Qwen 3.5 MTP embedding offload 与 fused LoRA bypass。",
        why: "这比新增一个节点更接近推理基础设施变化：LoRA 可以携带与自身匹配的注意力策略，低显存和融合路径也更不容易互相踩状态。但这些是主分支提交，不是新的稳定版；Windows、Linux、macOS 用户若依赖自定义节点，应等 release 或在隔离环境固定 commit 测峰值显存、输出一致性与节点兼容。",
        meta: ["GPL-3.0", "Windows / Linux / macOS", "主分支 · 固定 commit 测试"],
        source: "https://github.com/Comfy-Org/ComfyUI/commit/f49c531e5494b65d5ce6d1cca5ed578227da7ece"
      },
      {
        category: "机器人学习训练",
        level: "OCT 09 MAIN BRANCH · 训练侧",
        title: "LeRobot：把逐样本图像增强搬到策略 GPU",
        summary: "新增 opt-in 的 image_transforms.backend=gpu：DataLoader worker 只解码，图像增强按 batch 在策略设备执行，并用显式 torch.Generator 保持各样本随机参数与多帧相机历史的一致性；评测、rollout、checkpoint 和策略预处理器不受影响。",
        why: "官方在 ACT + LIBERO、batch 160 的测试中报告 H100 425→1200、A100 188→615、L4 60→179 samples/s，峰值分配显存均约 13 GB；但当 L4 的 8 个 CPU worker 已能供满数据时，GPU 路径反而从 192 降到 182。它只证明训练数据管线提速，不是策略成功率或真实机器人效果提升；应在自己的相机数、CPU/GPU 配比和增强组合上 A/B。",
        meta: ["Apache-2.0", "CUDA 训练 · opt-in", "LIBERO 基准 ≠ 实机验证"],
        source: "https://github.com/huggingface/lerobot/commit/b9cb121cb7d4e3e26ec5c906d08dda68d151ba52"
      },
      {
        category: "FPGA / SystemVerilog",
        level: "OCT 09 MAIN BRANCH · 仿真器修复",
        title: "Verilator：修正 clocking block 的驱动语义与封装生成",
        summary: "主分支修复多个 SystemVerilog 边界：同一信号由多个 clocking block 驱动时不再误报 MULTIDRIVEN，并按 IEEE 1800-2023 的“最后一次驱动生效”语义增加 DDR 回归；同时修复带 skew 的 clocking output 和 --lib-create 生成 wrapper 的端口声明。",
        why: "这对使用 clocking block 写验证平台、DDR 行为模型或把 Verilated 模型封成库的人有直接价值，相关提交都带回归用例。它们尚未成为正式 release，也没有综合、时序或 FPGA 资源数据，因为 Verilator 关注仿真/编译而非实现签核；建议固定 commit 跑自己的最小复现和完整 testbench，再决定是否提前跟主分支。",
        meta: ["LGPL-3.0 / Artistic-2.0", "SystemVerilog 仿真", "主分支 · 非综合结果"],
        source: "https://github.com/verilator/verilator/commit/1ab944aecc0ec440a44e3a4409e7cfcdb07ca287"
      },
      {
        category: "编码 Agent",
        level: "OCT 09 RELEASE · 相较 10/6 有新增",
        title: "OpenHands v1.26.0：开始用验证清单审计自己的 Agent 能力",
        summary: "相较 10 月 6 日的 v1.25.0，新版加入 verify-openhands skill 与 control-openhands CLI，把功能映射、daily pass、live recipe 和已复现缺陷放进同一套验证流程；还修复云端 sandbox 恢复重试、本地自动化日志读取、MCP STDIO 安装身份和 Git Sync 凭据展示。",
        why: "值得关注的不是功能数量，而是项目终于把“这个 Agent 功能是否真的还能跑”变成可重复执行的维护任务。它仍支持本机、Docker、VM 或远端后端；Docker 能隔离执行，但共享宿主工作区仍需独立目录或 worktree。验证清单也不是安全证明，权限、网络、密钥和失败回滚仍要按部署环境单独测试。",
        meta: ["MIT", "Node.js 24+ · Docker 可选", "验证清单 ≠ 安全认证"],
        source: "https://github.com/OpenHands/OpenHands/releases/tag/v1.26.0"
      },
      {
        category: "CLI / 基准测试",
        level: "OCT 08 RELEASE · 近 24 小时",
        title: "hyperfine v2.0.0：从计时器升级为轻量性能计数器",
        summary: "正式版除 wall-clock 外可测峰值内存、指令数、CPU cycles、cache miss 和 branch miss，并让绘图脚本与 JSON 导出覆盖多指标；--env 可在无中间 shell 时设置变量，适合比较线程数和运行配置。",
        why: "它让本地推理、图像处理和编译任务的对比不再只看耗时，但硬件计数器是否可用取决于操作系统与权限。2.0 默认直接执行命令而不经过 shell，含 &&、重定向或变量展开的旧脚本需显式 -S；JSON 升级为 schema v2，现有分析器也必须迁移。支持 Linux、macOS、Windows，安装成熟，但这是破坏性大版本。",
        meta: ["Apache-2.0 / MIT", "Linux / macOS / Windows", "默认无 shell · JSON schema v2"],
        source: "https://github.com/sharkdp/hyperfine/releases/tag/v2.0.0"
      },
      {
        category: "开发环境",
        level: "OCT 09 RELEASE",
        title: "mise v2026.10.5：dotfiles 同步开始主动防止秘密泄漏",
        summary: "dotfiles 新增按机器历史、仅本地历史和 merge=missing，并在同步前扫描 provider token、私钥块和常见 KEY/TOKEN/SECRET/PASSWORD 赋值；远程任务缓存的环境变量、vars 与参数也改为 BLAKE3 摘要，packslip 可限定签名 release 的 GitHub Actions workflow。",
        why: "适合在多台电脑同步开发环境的人，尤其是同时管理 Codex、Claude Code 和终端配置时。升级边界很明确：java@21/lts/latest 默认从 jdk.java.net OpenJDK 改为 Temurin，旧 lockfile 可能需要保留 vendor 或重锁；实验性功能也真正要求 experimental=true。跨平台可用，安全扫描只是防呆，不能替代 secret manager。",
        meta: ["MIT", "Windows / Linux / macOS", "Java 默认 vendor 破坏性变化"],
        source: "https://github.com/jdx/mise/releases/tag/v2026.10.5"
      },
      {
        category: "Agent 框架",
        level: "OCT 09 RELEASE",
        title: "LangChain 1.4.4：摘要溢出可重试，IPv6 SSRF 检查收紧",
        summary: "langchain 1.4.4 让 SummarizationMiddleware 在摘要步骤再次遇到上下文溢出时重试；同一发布窗口的 langchain-core 1.6.8 加固 scoped 与兼容 IPv6 地址的 SSRF 判断，随后 1.6.9 让 with_retry 接受 callable。",
        why: "对长会话 Agent，摘要本身失败是常见的二次故障；对会访问用户 URL 的工具，IPv6 形式绕过又是实际边界。它们都是 Python 库补丁，不会自动提供隔离、权限审批或完整失败恢复；采用时应锁定 langchain 与 core 的兼容组合，并用超长上下文、内网/环回 IPv6 和重试副作用做回归。",
        meta: ["MIT", "Python", "补丁发布 · 需配套回归"],
        source: "https://github.com/langchain-ai/langchain/releases/tag/langchain%3D%3D1.4.4"
      }
    ],
    deepDive: {
      title: "今日深挖：LeRobot 的 3× 不来自新模型，而来自消除数据饥饿",
      text: "这项改动把增强从 DataLoader 的逐样本 CPU 路径移到策略 GPU 的批处理路径，并用 gpu_chunk_size 控制瞬时开销。它的长期价值是让机器人学习训练的瓶颈可被显式定位：当相机多、CPU worker 少时，GPU 原本有 63–68% 时间在等数据，搬迁后 H100/A100/L4 的样本吞吐在给定配置下提高约 2.8–3.3 倍；但 CPU 已能供满的 L4 反而变慢，说明这不是通用开关。局限还包括约 13 GB 的测试显存、JPEGCompression 仍会回 CPU、改变尺寸的增强不能在多样本 batch 中使用，而且整个证据只覆盖训练数据管线。下一步应在目标数据集上同时记录 GPU 利用率、samples/s、峰值显存、增强可视化、固定 seed 可重复性和最终策略指标；只有管线与策略质量都不退化，才值得默认开启。",
      source: "https://github.com/huggingface/lerobot/commit/b9cb121cb7d4e3e26ec5c906d08dda68d151ba52"
    },
    noise: "判断：ArtCraft 今天进入 GitHub Trending，视觉工作台和 2D/3D 场景控制值得观察，但其最新标记版本仍是 9 月 26 日，当前榜单热度本身不是今天的新技术发布；README 中的大量模型也来自第三方云服务。它可以作为产品体验候选，却不应仅凭 stars 被描述成本地生成模型或当日基础设施突破。"
  },
  {
    date: "2026-10-08",
    label: "OCT 08",
    pulse: "今天的强信号集中在本地推理与 Agent 运行边界：运行时补齐跨后端性能和 Windows 稳定性，编码 Agent、编辑器与计算机操作工具则把隔离、会话一致性、失败恢复和可审阅性放到了功能之前。",
    metrics: [
      { value: "6", label: "今日信号" },
      { value: "6", label: "本地可部署" },
      { value: "0", label: "具身进展" },
      { value: "5", label: "Agent / 开发工具" }
    ],
    items: [
      {
        category: "本地 LLM 推理",
        level: "OCT 07 RELEASE · WINDOWS FIX",
        title: "Ollama v0.40.1：修复 Windows 大模型读取越界",
        summary: "补丁版修复 Clef 模型头部在 Windows 上读取超过 2 GiB 时的越界问题，并避免在 Windows 模型清单中使用符号链接；Apple MLX 路径也移除了已被上游吸收的 Metal residency 临时补丁。",
        why: "这是小版本但影响真实可用性，尤其适合在 Windows 上运行大文件模型的人。Ollama 仍提供 macOS、Windows、Linux 与部分 JetPack 构建，硬件和内存门槛取决于具体 GGUF/MLX 模型；本次没有统一性能提升声明，非 Clef 或非 Windows 用户无需仅因版本号急升级。",
        meta: ["MIT", "Windows / macOS / Linux", "2 GiB 读取修复 · 非性能大版本"],
        source: "https://github.com/ollama/ollama/releases/tag/v0.40.1"
      },
      {
        category: "AI 编程编辑器",
        level: "OCT 07 RELEASE",
        title: "Zed v1.23.2：Agent 会话状态与 MCP 工具结果更可靠",
        summary: "新增 idle Agent 线程保留上限，改进 ACP Agent 计划状态刷新与过载自动重试；并修复 MCP 可选字段被误判为必填、工具输出缺失或过期、旧响应清空新提示词，以及关闭中的外部 Agent 会话仍驻留内存等问题。",
        why: "这些变化不炫，但直接影响长时间编码会话是否可审阅、是否把旧状态误当新结果。版本还加入 JSONL/NDJSON 表格预览、远程 terminal.shell 和企业代理证书修复。适合已经用 Zed Agent/ACP 的用户升级验证；外部 Agent 的权限边界和费用仍由对应后端决定，编辑器修复不能替代仓库隔离与人工 review。",
        meta: ["GPL-3.0-or-later（部分 Apache-2.0）", "macOS / Linux / Windows", "ACP · MCP · 会话恢复"],
        source: "https://github.com/zed-industries/zed/releases/tag/v1.23.2"
      },
      {
        category: "计算机使用 Agent",
        level: "OCT 08 MAIN BRANCH · DAILY TRENDING",
        title: "Cua Driver：把‘后台点击’失败改成显式拒绝",
        summary: "今天的主分支连续修复后台 GUI 操作：当 LibreOffice 无法接收后台像素点击、Chromium 地址栏无法安全后台提交时直接拒绝；run_actions 也增加陈旧目标恢复、同名元素按角色消歧，并修复宿主机通过 HTTP 代理连接。",
        why: "这类失败语义比演示成功率更重要：Agent 若在错误窗口悄悄点击，后果往往比任务失败更糟。Cua Driver 可在 macOS、Windows、Linux 本地运行并通过 CLI/MCP/SDK 接入，Cua Bench 可先用模拟任务评测；但后台输入能力受应用与平台限制。仓库大部分为 MIT，Cua Spaces 属 FSL-1.1-MIT，模型和数据还需逐项核对许可。",
        meta: ["MIT / FSL 分区许可", "macOS / Windows / Linux", "显式失败 · 陈旧目标恢复"],
        source: "https://github.com/trycua/cua"
      },
      {
        category: "Agent 记忆",
        level: "OCT 06 RELEASE · DAILY TRENDING",
        title: "claude-mem v13.34.2：为提示缓存一致性撤回历史裁剪",
        summary: "修复 OpenRouter、Gemini 等 OpenAI 兼容观察器中的回归：此前每轮改写已发送的旧工具消息，导致提示前缀不再一致、缓存无法复用；新版停止在同一 generation 内裁剪历史，让后续请求只追加而不改写已发送前缀。",
        why: "这是 Agent 记忆系统常被忽略的工程问题：压缩上下文不一定省钱，若破坏 provider 的 prefix cache，反而会重复计费与增加延迟。项目需要 Node.js 20+，可本地观察或接 OpenRouter/Gemini/Anthropic；官方明确没有生产成本测量，且回归套件 881 项仍有 1 项既有 socket timing 失败，因此应先对自己的长会话测缓存命中、token 与隐私边界。",
        meta: ["Apache-2.0", "Node.js 20+", "前缀缓存 · 成本未实测"],
        source: "https://github.com/thedotmack/claude-mem/releases/tag/v13.34.2"
      },
      {
        category: "自托管 Git",
        level: "OCT 06 RELEASE · 相较 9/29 有新增",
        title: "Gitea v28.1.0：并发 repack 与数据库隔离细节补强",
        summary: "继 9 月 29 日收录 v28.0.0 后，维护版修复 go-git 在并发 repack 删除 pack 时的索引恢复与容错，并调整 MySQL/MariaDB 为 READ COMMITTED、MSSQL 为 READ_COMMITTED_SNAPSHOT；还补上多处 API/Web handler 检查和受保护分支 Actions 推送回归。",
        why: "对小团队自托管而言，这些是比新增页面更实际的可靠性改进，尤其是后台维护与 Web 请求同时访问仓库时。升级前仍应备份仓库与数据库，并在所用数据库上验证事务与 Actions；这是维护版而非安全公告，不能仅凭‘新增检查’推断存在已修复漏洞。",
        meta: ["MIT", "Go · 自托管", "并发 repack · DB 隔离"],
        source: "https://github.com/go-gitea/gitea/releases/tag/v28.1.0"
      },
      {
        category: "CLI / 终端",
        level: "OCT 08 MAIN BRANCH · DAILY TRENDING",
        title: "cmux：面向多编码 Agent 的原生 macOS 终端工作台",
        summary: "基于 Ghostty 的 Swift/AppKit 终端把多 Agent 会话放进垂直标签、分屏与统一通知面板，并附带可脚本化浏览器、CLI/socket API、SSH 工作区和 Git/PR 状态。今天的主分支修复了 Claude Computer Use MCP 守护进程认证、后台浏览器输入和启动崩溃。",
        why: "适合同时跑多条 Claude Code、Codex 或 OpenCode 会话、又不想进入重型编排平台的 macOS 用户；它的价值是注意力管理，不是替 Agent 提供权限隔离。当前是 macOS 原生应用，Linux/Windows 用户无法直接受益；README 标为 GPL，但 GitHub 元数据未识别 SPDX，发布包还捆绑 LGPL-2.1+ 的 gettext 组件，二次分发前需检查完整许可文件。",
        meta: ["macOS · Swift/AppKit", "Ghostty · 浏览器自动化", "许可需按包核对"],
        source: "https://github.com/manaflow-ai/cmux"
      }
    ],
    deepDive: {
      title: "今日深挖：Agent 记忆的成本问题，本质上是前缀不变性",
      text: "claude-mem 这次回退历史裁剪，说明上下文压缩并不天然等于成本下降：只要系统改写已经发送过的前缀，provider 的提示缓存就可能整体失效，后续每轮都重新计算。长期更可靠的设计应把不可变历史、可追加记忆和可重新生成的摘要分开，并为缓存命中、token、延迟和隐私建立真实测量。该项目没有给出生产成本结论，因此下一步应在自己的长会话上做 A/B：固定任务与模型，对比缓存命中率、输入 token、首 token 延迟、摘要偏差和本地保存边界。",
      source: "https://github.com/thedotmack/claude-mem/releases/tag/v13.34.2"
    },
    noise: "判断：agent-skills 今天在 Trending 很显眼，但仓库最近一次推送是 10 月 3 日，且技能文本本质上是工作流约束，不是隔离、评测或失败恢复能力本身。它可作为检查清单参考，却不应仅凭榜单热度被包装成今天出现的新 Agent 基础设施。"
  },
  {
    date: "2026-10-07",
    label: "OCT 07",
    pulse: "今天最清晰的趋势是‘可运行边界’正在变具体：生成工具公开了离线、显存与消费级 GPU 路径，推理服务补上重启与安全控制，机器人项目则开始主动标明仿真证据不能替代实机验收。",
    metrics: [
      { value: "5", label: "今日信号" },
      { value: "5", label: "本地可部署" },
      { value: "2", label: "具身进展" },
      { value: "1", label: "EDA 新工具" }
    ],
    items: [
      {
        category: "音视频生成",
        level: "OCT 06 OPEN SOURCE",
        title: "Kandinsky 6：同步视频与 44 kHz 音频的消费卡路径",
        summary: "新公开的 3B Lite 与 29B Pro 扩散模型可生成 5 秒同步音视频，支持文生音视频、图生音视频，并通过独立超分模块输出 1920×1080；仓库给出 RTX 4090、5060 Ti、5080、5090、A100 与 H100 的预设和基准。",
        why: "消费级 GPU 确实进入官方支持表，但离实时很远：官方热启动测试中，RTX 4090 生成 Lite Full HD 约 578 秒、Pro Full HD 约 1,247 秒，且不含载权重与 MP4 编码。要求 NVIDIA GPU、Python 3.13/3.14、CUDA 13；Ampere/Ada/消费级 Blackwell 还需本机 nvcc 编译 SageAttention。代码为 MIT，下载权重前仍应单独核对模型卡许可。",
        meta: ["MIT（代码）", "NVIDIA GPU · CUDA 13", "3B / 29B · 5 秒音视频"],
        source: "https://github.com/kandinskylab/kandinsky-6"
      },
      {
        category: "CAD 自动化",
        level: "OCT 06 RELEASE · DAILY TRENDING",
        title: "text-to-cad v0.7.15：给编码 Agent 一个可检查的 CAD 执行层",
        summary: "本地工具让 Claude Code、Codex、Cursor、Gemini 等 Agent 通过插件或 MCP 生成 STEP、GLB、STL、3MF，并提供参数化几何、DFM 检查和工程图。v0.7.15 增加封闭网格的圆角扫掠茶杯示例，并收紧按影响范围运行的 CI 与发布分支安装流程。",
        why: "它的价值不是保证一句话得到可制造零件，而是把 Agent 生成的 Python/几何操作落到 OpenCASCADE 与 build123d 的确定性执行链上。需要 Python 3.11+、Node.js 20+，首次运行会联网下载运行时；尺寸、公差、封闭性和 DFM 结果仍必须人工或脚本复核。",
        meta: ["MIT", "Python 3.11+ · Node 20+", "STEP / STL / 3MF · MCP"],
        source: "https://github.com/earthtojake/text-to-cad/releases/tag/v0.7.15"
      },
      {
        category: "EDA / 低功耗设计",
        level: "OCT 06 NEW REPOSITORY",
        title: "Power Intent Studio：把 RTL 层级与 UPF / CPF 放到同一张图上",
        summary: "新开源桌面工具可展开 Verilog、SystemVerilog、VHDL 和 Liberty 宏层级，交互定义电源域、供电集合、开关、隔离、保持、级联电平转换与电源状态表，并导入/导出 UPF 3.0/3.1 与 CPF 2.0/2.1。",
        why: "对低功耗 RTL 设计与评审很实用：仓库附带混合层级示例和约 2,500 个测试，但当前验证主要是规范对照、参考文件与自身往返，不等同于主流商业 EDA 的签核。Python 3.10+ 可在 Windows、Linux、macOS 运行；VHDL 额外依赖 GHDL 与 ghdl-yosys-plugin。代码 Apache-2.0，但打包分发还要考虑依赖许可。",
        meta: ["Apache-2.0", "Verilog / SystemVerilog / VHDL", "UPF 3.1 · CPF 2.1"],
        source: "https://github.com/mikespyke17/power-intent-studio"
      },
      {
        category: "机器人学习评测",
        level: "OCT 05 NEW REPOSITORY · 仿真",
        title: "OCBench：面向离线到在线控制的可扩展操控基准",
        summary: "新公开基准提供 5 类环境、28 个操控任务，覆盖状态与像素观察、行为克隆与强化学习；接口兼容 Gymnasium，默认用 MJWarp 做 GPU 并行，也提供 CPU MuJoCo 变体和可自动下载/生成的数据集。",
        why: "它适合比较数据驱动控制算法，示例可并行运行 1,024 个环境，CPU 版也能低门槛试用。必须明确：这是 UR5e + Robotiq 2F-85 描述上的仿真基准，没有真实机器人闭环或 sim-to-real 成功证据；像素版、GPU 吞吐和训练结果应按自己的硬件重新测。",
        meta: ["MIT · Python 3.10+", "MuJoCo / MJWarp", "28 tasks · 仿真无实机"],
        source: "https://github.com/seohongpark/ocbench"
      },
      {
        category: "低成本机器人 / 强化学习",
        level: "OCT 06 NEW REPOSITORY · 仿真验证",
        title: "MicroDuck HD1910M：板端运行链完整，但动作验收仍在仿真",
        summary: "围绕 Radxa ZERO 3W、15 个飞特 HD1910M 舵机、BNO08x IMU 与 CSI 相机构建，公开 Rust 底层/后端、MuJoCo 与 RL 训练、四个 ONNX 动作模型、ARM64 运行包和 Android APK，并给出布线、零位、模型哈希和部署步骤。",
        why: "可复现细节较多，但仓库自己也明确：当前起身与翻滚证据是 App 触发的独立仿真，其他倒地初态未全部通过，不能宣称实机或全工况验收；默认 API 无令牌，只应放可信局域网。Linux 板端需 glibc 2.35+、Rust 1.89 与实际校准文件；仓库未声明许可证，第三方权重再分发/商用也需逐项确认。",
        meta: ["许可证未声明", "Radxa ZERO 3W · ARM64", "MuJoCo 验证 ≠ 实机验收"],
        source: "https://github.com/zhuoligetu123/microduck-hd1910m"
      }
    ],
    deepDive: {
      title: "今日深挖：Power Intent Studio 把低功耗意图从 Tcl 文本变成可审查结构",
      text: "它最有价值的地方，是把 RTL/Liberty 层级、电源域、隔离、保持和电源状态表放到同一个可视模型里，再导入导出 UPF/CPF；这让低功耗意图更容易进入代码评审和自动化回归。局限是当前证据主要来自规范对照、示例和自身往返测试，不等同于商业 EDA 的语义一致性或签核。下一步应选一个真实混合语言模块，在工具与现有 EDA 间双向往返，逐项核对层级绑定、域边界、隔离/保持条件和错误诊断，再决定是否进入正式流程。",
      source: "https://github.com/mikespyke17/power-intent-studio"
    },
    noise: "判断：DeepGEMM 今天进入 GitHub Trending 很显眼，但仓库最近一次推送仍停在 9 月 30 日，当前榜单位置本身不是 24–72 小时内的新技术进展。它仍值得关注内核质量，却不应仅凭当日 stars 或排名重复包装成‘今天发布’。"
  },
  {
    date: "2026-10-06",
    label: "OCT 06",
    pulse: "这一天的主线是本地 AI 工具从“支持更多模型”进入“统一执行语义与可恢复工作流”：图像工具补离线边界，推理运行时重做批处理，多 Agent 控制台开始认真处理监听地址与会话密钥。",
    metrics: [
      { value: "5", label: "今日信号" },
      { value: "5", label: "本地可部署" },
      { value: "0", label: "具身进展" },
      { value: "2", label: "视觉工具链" }
    ],
    items: [
      {
        category: "本地 LLM 推理",
        level: "OCT 06 RELEASE（中国时区）",
        title: "llama.cpp v0.6.0：统一 token、embedding 与状态批处理",
        summary: "扩展 batch API 新增 llama_process，可在同一批次处理 token、embedding 与 MTP/deepstack 状态；同时支持 GLM-5.3-Flash、Clef 视觉决策模型、Qwen4Exp MTP，并升级 ggml 0.26。",
        why: "Metal、Vulkan、CUDA、WebGPU、OpenCL、SYCL、Hexagon 与 Windows ARM64 都有新增路径；官方报告 Apple GPU 小批量矩阵内核最高约 3×，但该数字不是所有模型的端到端速度。session/state 版本与 C API 同时变化，嵌入式应用应先验证旧会话恢复、批尺寸、峰值内存和数值一致性。",
        meta: ["MIT", "CPU / Metal / CUDA / Vulkan / WebGPU", "API 与 session 格式变更"],
        source: "https://github.com/ggml-org/llama.cpp/releases/tag/v0.6.0"
      },
      {
        category: "图像 / 视频生成",
        level: "OCT 06 RELEASE（中国时区）",
        title: "ComfyUI v0.39.0：离线开关与模型资产库加固",
        summary: "加入 --offline 与 --disable-partner-nodes，自动在集成显卡上关闭 pinned memory；修复 Qwen-Image 2.1 int8/int4 缓存崩溃、MiniMax H3 VAE 卸载，并改善 16-bit EXR、视频保存和资产扫描事务。",
        why: "对本地优先用户，明确关闭联网节点比新增云模型更重要。Windows、Linux、macOS 都能使用，显存取决于模型与量化；升级前仍需备份环境并检查自定义节点，因为前端和资产数据库改动较多。",
        meta: ["GPL-3.0", "Windows / Linux / macOS", "离线模式 · int8/int4 修复"],
        source: "https://github.com/Comfy-Org/ComfyUI/releases/tag/v0.39.0"
      },
      {
        category: "扩散模型工具链",
        level: "OCT 06 RELEASE",
        title: "Diffusers v0.41.0：Qwen-Image 2.1 与分片加载",
        summary: "集成 Qwen-Image 2.1 的文生图、编辑、多参考图、原生 RGBA、LoRA 训练与单文件加载；另加入 LTX-2.5 DFR、Cosmos 3 SeaCache 和 W8A8/W8A16 去噪。",
        why: "张量并行加载让每个 rank 只读取自己的权重分片，降低加载阶段内存，但它仍是 Python/PyTorch 工具链而非一键桌面应用。ONNX 支持已弃用，依赖 ONNX Runtime 的现有流程应迁移到 Optimum 并做兼容回归。",
        meta: ["Apache-2.0", "Python / PyTorch", "Qwen-Image 2.1 · TP 分片加载"],
        source: "https://github.com/huggingface/diffusers/releases/tag/v0.41.0"
      },
      {
        category: "编码 Agent",
        level: "OCT 06 RELEASE",
        title: "OpenHands v1.25.0：多后端控制台补齐会话边界",
        summary: "Agent Canvas 增加批量模型配置、启动时模型路由、服务端工具目录和原生 Git 自动化入口，并修复移动端 WebSocket、云端限流、委派任务追踪和监听地址上的会话密钥暴露。",
        why: "它能本地、Docker、VM 或远端运行 OpenHands、Claude Code、Codex、Gemini 与 ACP Agent。无沙箱模式会让 Agent 直接访问主机文件；多 Docker 对话隔离执行，但共享同一宿主工作区仍会冲突，应该配独立目录或 worktree。",
        meta: ["MIT", "Node.js 24+ · Docker 可选", "loopback 会话密钥 · 工作区隔离"],
        source: "https://github.com/OpenHands/OpenHands/releases/tag/v1.25.0"
      },
      {
        category: "CLI / 终端",
        level: "OCT 06 RELEASE（中国时区）",
        title: "Lazygit v0.66.0：分支栈操作进入主视图",
        summary: "可直接在主视图 stage、unstage、discard，按栈顺序展示分支，并一次推送重写后的分支栈；还可判断分叉来自本地重写还是上游重写，并在不 checkout 的情况下快进分支。",
        why: "适合频繁 rebase、worktree 与 stacked branches 的终端用户。新版同时加入动态深浅主题和更准确的提交图字符，但批量推送/丢弃仍是高影响操作；应先在非关键仓库熟悉确认提示和自定义键位。",
        meta: ["MIT", "Windows / Linux / macOS", "分支栈 · worktree · TUI"],
        source: "https://github.com/jesseduffield/lazygit/releases/tag/v0.66.0"
      }
    ],
    deepDive: {
      title: "今日深挖：llama.cpp 的 v0.6 不只是新增模型",
      text: "扩展 batch API 把 token、embedding 与每 token 状态放进同一执行语义，为 MTP、多模态和 decision-model 服务端接口提供共同基础；ggml 0.26 再把稀疏注意力、W4A4、BF16 与移动 DSP 后端向下铺开。长期价值在统一，而风险也来自统一：API、session 格式和多个后端同时改变。下一步最值得做的是在固定量化文件上对照 v0.5/v0.6 的首 token、持续吞吐、会话恢复和峰值内存，而不是只跑一次启动测试。",
      source: "https://github.com/ggml-org/llama.cpp/releases/tag/v0.6.0"
    },
    noise: "判断：把“新增某个 300B+ 模型支持”直接解读为普通电脑可部署，是这一天最容易出现的误导。运行时能识别模型结构，不等于消费级内存、带宽和量化质量已经满足实际使用。"
  },
  {
    date: "2026-10-05",
    label: "OCT 05",
    pulse: "这一天值得关注的不是单纯提速，而是服务恢复、仿真物理语义和开发环境秘密管理都开始把失败模式写进正式版本。",
    metrics: [
      { value: "5", label: "今日信号" },
      { value: "4", label: "本地可部署" },
      { value: "1", label: "具身进展" },
      { value: "2", label: "可靠性更新" }
    ],
    items: [
      {
        category: "LLM 推理服务",
        level: "OCT 05 RELEASE",
        title: "vLLM v0.31.0：GPU 权重常驻与请求隔离",
        summary: "新增 vllm preload 权重缓存守护进程，让量化后权重跨引擎重启保留在 GPU；另有实验性 CRIU 初始化快照、更多推测解码、并行调度和 KV 压力控制。",
        why: "生产价值还包括默认拒绝每请求多模态处理参数、补强 prefix cache 与 LoRA 路径隔离。提供 CUDA 13/12.9、ROCm、XPU、CPU 和 macOS CPU 构建，但破坏性变更多；应先测重启时间、常驻显存、p95 延迟、并发和失败回滚。",
        meta: ["Apache-2.0", "GPU / CPU 服务端", "preload · CRIU · 安全边界"],
        source: "https://github.com/vllm-project/vllm/releases/tag/v0.31.0"
      },
      {
        category: "机器人仿真",
        level: "OCT 05 RELEASE · 仿真",
        title: "MuJoCo 3.15.0：执行器阻尼语义发生破坏性变化",
        summary: "dampratio 改用运行点 qpos0 的操作空间惯量，纳入耦合、腱和 armature；同时加入实验性 Stable Neo-Hookean 3D 柔性体、胶囊 multicontact、insidesite protrusion 传感，以及超过 2 GiB 模型序列化支持。",
        why: "这会改变多关节链、腱和 site actuator 的实际阻尼，旧策略即使代码能跑，动态响应也可能不同。它是仿真引擎更新，不代表真实机器人性能；迁移前应对相同初态、控制器增益、能量和接触轨迹做回归，并单独标注 sim-to-real 重新验证。",
        meta: ["Apache-2.0", "CPU / GPU 仿真", "dampratio breaking change · 非实机"],
        source: "https://github.com/google-deepmind/mujoco/releases/tag/3.15.0"
      },
      {
        category: "开发环境",
        level: "OCT 05 RELEASE",
        title: "mise v2026.10.3：秘密不再进入会话差异与环境缓存",
        summary: "秘密值改为在 __MISE_DIFF / __MISE_SESSION 中保存摘要，包含秘密的环境不再写入 env cache；同时加入 Stow 风格 dotfile groups、可模板化 Compose bootstrap 和冲突检测。",
        why: "适合用同一工具管理语言版本、任务、dotenv、机器初始化和 dotfiles 的团队。摘要仍不是 keyed hash，低熵秘密理论上可被猜测；旧 shell 会在下一次提示符重写状态，升级后仍应检查进程环境、缓存目录和插件的 redact 行为。",
        meta: ["MIT", "Windows / Linux / macOS", "secret cache · dotfile groups"],
        source: "https://github.com/jdx/mise/releases/tag/v2026.10.3"
      },
      {
        category: "计算机使用 Agent",
        level: "OCT 05 RELEASE",
        title: "Cua SDK v0.4.1：跨进程 token refresh 改为 single-flight",
        summary: "补丁将认证 token 刷新合并为跨进程 single-flight，并保持已有 session 存活，降低多个 Agent/工作进程同时刷新导致的竞态和重复认证。",
        why: "这是小改动但直接关系长任务可靠性，尤其是本地 sandbox、桌面驱动和并发 Agent 共用凭据时。Cua SDK/Driver 主体可本地运行，许可按组件区分；认证稳定不等于操作权限安全，仍要限制可见目录、桌面会话和网络出口。",
        meta: ["MIT 为主 · 组件许可分区", "Python / TypeScript / Rust", "认证竞态修复"],
        source: "https://github.com/trycua/cua/releases/tag/cua-sdk-v0.4.1"
      },
      {
        category: "CLI / 基准测试",
        level: "OCT 05 RELEASE",
        title: "hyperfine v1.21.0：峰值内存与导出统计更可信",
        summary: "Unix 上改为逐命令采集峰值内存，Windows 保留 100ns CPU 时间精度；修复 reference 导出比较、Welch t-test 解读、负 parameter step 导致的挂起与导出残留字节。",
        why: "适合比较编译器、CLI、推理启动或数据处理命令，但它测的是进程级命令，不自动解释缓存、热身和 GPU 异步。新版提供 Windows ARM64 与 Linux ARM64 musl 构建；建议显式设置 warmup、随机化顺序和固定输入。",
        meta: ["Apache-2.0 / MIT", "Windows / Linux / macOS", "峰值内存 · 统计修复"],
        source: "https://github.com/sharkdp/hyperfine/releases/tag/v1.21.0"
      }
    ],
    deepDive: {
      title: "今日深挖：vLLM 的快速重启是一种状态管理能力",
      text: "preload 的核心不是让稳态推理更快，而是把“已量化权重”从单个引擎生命周期中抽离出来，让更新与故障恢复少付一次装载成本；CRIU 快照则进一步尝试恢复已初始化引擎。局限是常驻权重会长期占用 GPU，快照仍实验性且范围有限。建议用真实模型记录冷启动、preload 重启、显存驻留、并发 p95 和回滚五组数据，再决定是否用于生产。",
      source: "https://github.com/vllm-project/vllm/releases/tag/v0.31.0"
    },
    noise: "判断：把“快速重启”当成“更低稳态显存”是误读。权重缓存恰恰依赖显存常驻，价值在恢复时间，不是空闲资源占用。"
  },
  {
    date: "2026-10-04",
    label: "OCT 04",
    pulse: "这一天的共同主题是可恢复性：视觉工具把项目状态与导出放进工作台，Python/Node 工具开始支持只靠锁文件复现，异步运行时则集中修补关停、锁与溢出边界。",
    metrics: [
      { value: "5", label: "今日信号" },
      { value: "5", label: "本地可部署" },
      { value: "0", label: "具身进展" },
      { value: "2", label: "工具链修复" }
    ],
    items: [
      {
        category: "图像 / 视频生成",
        level: "OCT 04 ALPHA",
        title: "InvokeAI 7.0 alpha 1：生成、画布、视频与超分合并为工作台",
        summary: "新项目模型会保存画布、生成设置、工作流、队列和独立图库；可导出 .invk。新 Canvas 支持图层组、16 种混合模式、非破坏调整、压感笔刷、选择、文字、自定义字体、历史回看与 PSD 导出，Video 面板覆盖 MiniMax H3 与 LTX-2.5 音视频路径。",
        why: "这是对本地视觉工作流的重大重构，但明确属于 alpha。v7 需要 Python 3.12，数据库迁移不可回退给 v6；测试必须使用全新 root，不能指向现有生产图库。显存仍由所选图像/视频模型决定，界面统一不等于低配硬件能运行所有模型。",
        meta: ["Apache-2.0", "Python 3.12 · 本地 GPU", "alpha · 数据库迁移单向"],
        source: "https://github.com/invoke-ai/InvokeAI/releases/tag/v7.0.0-alpha.1"
      },
      {
        category: "Python 工具链",
        level: "OCT 04 RELEASE（中国时区）",
        title: "uv 0.12.23：只靠 uv.lock 做 frozen 恢复",
        summary: "预览功能允许在没有 workspace manifest 时，用 frozen-lockfile 对 uv.lock 执行 sync、export、tree 与 workspace metadata；同时加入 CPython 3.15 rc3。",
        why: "适合构建产物或缓存层只携带锁文件的复现流程。该能力仍是 preview，且锁文件无法替代业务配置与私有索引凭据；Windows ARM64 上还修复了 x86-64 Python 仿真环境误编译 win_amd64 wheel 的问题。",
        meta: ["Apache-2.0 / MIT", "Windows / Linux / macOS", "frozen lockfile · preview"],
        source: "https://github.com/astral-sh/uv/releases/tag/0.12.23"
      },
      {
        category: "Node.js 工具链",
        level: "OCT 04 RELEASE（中国时区）",
        title: "pnpm v12.9.1：WebContainer WASM 拆包，主包回到约 4 MB",
        summary: "StackBlitz WebContainer 的 WASM 构建独立为 @pnpm/wasm，pnpm 主包从约 55 MB 回到约 4 MB；同时修复 GitLab CI provenance 发布、私有 registry 重定向 TLS 和 frozen lockfile 兼容。",
        why: "浏览器容器需显式安装 @pnpm/wasm，原生环境仍使用本地可执行文件。对 monorepo 和 CI，包体缩小是真实收益，但这是安装分发变化；升级前要核对 WebContainer 镜像与自更新策略，避免同时存在 Homebrew 与自更新副本。",
        meta: ["MIT", "Node.js / WebContainer", "WASM 拆包 · provenance"],
        source: "https://github.com/pnpm/pnpm/releases/tag/v12.9.1"
      },
      {
        category: "异步运行时",
        level: "OCT 04 RELEASE",
        title: "Tokio 1.53.2：集中修补关停、锁与 mpsc 边界",
        summary: "修复 buffered relative seek 整数溢出、Windows child handle 关闭前未注销 wait、blocking pool 关停锁顺序、mpsc 索引回绕与 Permit 发送，以及 timer/waker 在锁内释放的问题。",
        why: "这些不是普通依赖刷新：它们落在高并发服务最难复现的停机、取消和 wraparound 路径。使用 Tokio 进程、文件 I/O、定时器或 channel 的服务应升级后跑关停与压力测试；io_uring 与 taskdump 的若干修复仍属于 unstable。",
        meta: ["MIT", "Rust · 跨平台", "shutdown · mpsc · timer"],
        source: "https://github.com/tokio-rs/tokio/releases/tag/tokio-1.53.2"
      },
      {
        category: "终端 / Shell",
        level: "OCT 04 RELEASE",
        title: "Nushell 0.116.1：跨平台修复版",
        summary: "0.116.1 为 Windows、Linux、macOS 提供完整构建，是 0.116 系列的补丁版本，重点修补前一版本的回归并更新依赖要求说明。",
        why: "适合把表格化数据管道作为日常 shell 的用户，但官方简短 release note 没有给统一性能数据。它是跨平台可直接下载的维护版；依赖外部插件或自定义命令的环境应先在副本配置中验证兼容。",
        meta: ["MIT", "Windows / Linux / macOS", "结构化数据 Shell"],
        source: "https://github.com/nushell/nushell/releases/tag/0.116.1"
      }
    ],
    deepDive: {
      title: "今日深挖：InvokeAI 7 把生成工具改造成可恢复项目系统",
      text: "它不再把生成、画布、工作流、视频和超分视为互不相干的页面，而是把它们放进一个可自动保存、可导出的项目状态中；这比单纯新增模型更接近长期创作工具。风险同样清楚：数据库迁移不可逆、界面和画布引擎重写、alpha 明示会破坏数据。最合理的下一步是在新 root 中导入一套非关键工作流，测试崩溃恢复、双窗口同步、PSD/.invk 导出和显存峰值，绝不原地升级 v6。",
      source: "https://github.com/invoke-ai/InvokeAI/releases/tag/v7.0.0-alpha.1"
    },
    noise: "判断：把 InvokeAI 7 alpha 当成可直接替换 v6 的稳定升级，会低估单向数据库迁移和新画布引擎的风险。功能跨度大不等于迁移成本小。"
  },
  {
    date: "2026-10-03",
    label: "OCT 03",
    pulse: "这一天的高价值更新主要在“输入不可信”这条线上：推理运行时修内存越界，包管理器修凭据重定向，自托管相册和视觉训练工具则补数据一致性与恢复路径。",
    metrics: [
      { value: "5", label: "今日信号" },
      { value: "5", label: "本地可部署" },
      { value: "0", label: "具身进展" },
      { value: "2", label: "安全修复" }
    ],
    items: [
      {
        category: "端侧模型运行时",
        level: "OCT 03 RELEASE（中国时区）",
        title: "ONNX Runtime 1.28.3：集中修复内存安全与图校验",
        summary: "修复 EmbedLayerNormalization shape inference 越界、sub-byte buffer 复用造成 heap overflow、Loop/Scan initializer 越界，以及 ConvTransposeWithDynamicPads 等路径；同时拒绝不合法 graph/subgraph 结构。",
        why: "这类补丁对桌面、移动和边缘部署比新增算子更重要，因为模型文件可能来自外部。版本还修复 plugin EP 单 tensor 传输的 stream 保留，并补 ARM64、Android、NuGet 等打包基础设施；采用方应重新跑模型加载、恶意/损坏模型和目标 EP 回归。",
        meta: ["MIT", "CPU / GPU / NPU / Mobile", "内存安全 · 模型校验"],
        source: "https://github.com/microsoft/onnxruntime/releases/tag/v1.28.3"
      },
      {
        category: "Node.js 工具链",
        level: "OCT 03 RELEASE（中国时区）",
        title: "pnpm v12.9.0：登录凭据不再随跨域重定向转发",
        summary: "pnpm login 修复把请求体凭据转发到另一 origin 的问题；同时加入 per-registry networkConcurrency、StackBlitz WebContainer WASM 路径和更完整的 store 项目记录。",
        why: "安全修复影响使用私有 registry、镜像与 SSO 重定向的开发环境。新版也修复 Android store lock、frozen lockfile、hoisted filtered install 和 optional dependency 失败处理；升级后应检查内部 registry 的重定向与 CA 配置。",
        meta: ["MIT", "Node.js · 跨平台", "credential redirect · registry 限流"],
        source: "https://github.com/pnpm/pnpm/releases/tag/v12.9.0"
      },
      {
        category: "自托管相册",
        level: "OCT 03 RELEASE CANDIDATE",
        title: "Immich v3.3.0-rc.2：ML 内存路径与移动备份继续收敛",
        summary: "设置 MACHINE_LEARNING_MODEL_REVISION=v2 可启用新内存/性能路径；RC2 修复 TensorRT-RTX session 串行化、half-precision 空数组、OpenVINO 2026.4.1，以及 iOS 后台批次、重复上传、缩略图和共享相册信息。",
        why: "适合愿意测试的人，不适合直接覆盖家庭唯一图库。官方明确是 RC，要求先备份数据库和媒体库；服务端用 Docker Compose，移动端通过 APK/TestFlight。性能和内存收益未给统一硬件基准，应在副本库测人脸识别、视频转码和后台同步。",
        meta: ["AGPL-3.0", "Docker · Android / iOS", "RC · ML revision v2"],
        source: "https://github.com/immich-app/immich/releases/tag/v3.3.0-rc.2"
      },
      {
        category: "开发环境",
        level: "OCT 03 RELEASE",
        title: "mise v2026.10.1：超时与 Ctrl-C 真正终止任务树",
        summary: "mise run --timeout 现在停止实际任务，Windows 使用 taskkill /F /T；单次 Ctrl-C 允许任务清理后以 130 退出。还修复 Windows daemon、Node IPC shim、Rust lockfile 和 GitHub asset 误选 sidecar。",
        why: "对把 mise 当任务编排器的项目，这是失败恢复而不是小体验改进。raw=true 任务不受整轮 timeout 终止，Windows daemon 还依赖新版 pitchfork；升级后应专测嵌套任务、Docker Compose、Ctrl-C 与超时后的孤儿进程。",
        meta: ["MIT", "Windows / Linux / macOS", "timeout · Ctrl-C · daemon"],
        source: "https://github.com/jdx/mise/releases/tag/v2026.10.1"
      },
      {
        category: "视觉模型部署",
        level: "OCT 03 RELEASE",
        title: "Ultralytics 8.4.172：OBB 裁剪、AMP 匹配与 INT8 校准修复",
        summary: "旋转框 crop 现在按 OBB 对齐；RT-DETR Hungarian cost 改用 float32 避免 AMP 精度误配，AIFI 修非方形特征图，NaN 恢复与 resume 状态也得到修正；小数据集可完成 OpenVINO INT8 calibration。",
        why: "适合检测、跟踪和边缘导出的工程用户，特别是 OBB 与小样本校准。JetPack 5 Docker 的 OpenBLAS NaN 也有修复；Ultralytics 采用 AGPL/企业双轨许可，商用集成需核对条款，且这些修复不等于所有任务精度提升。",
        meta: ["AGPL-3.0 / 企业许可", "Python · JetPack / OpenVINO", "OBB · INT8 · AMP"],
        source: "https://github.com/ultralytics/ultralytics/releases/tag/v8.4.172"
      }
    ],
    deepDive: {
      title: "今日深挖：ONNX Runtime 把模型文件当成不可信输入",
      text: "1.28.3 的多个修复都发生在执行之前：shape inference、sub-byte buffer、Loop/Scan initializer 和非法子图校验。这说明端侧运行时的攻击面不只在算子执行，加载、推断形状和内存复用同样关键。对接收用户模型或自动下载模型的应用，下一步应把模型 hash、来源、最大尺寸、加载超时和崩溃隔离纳入部署流程，并用损坏模型做负向测试。",
      source: "https://github.com/microsoft/onnxruntime/releases/tag/v1.28.3"
    },
    noise: "判断：Immich RC 的“内存/性能改进”容易被理解为稳定版收益，但官方没有给统一硬件基准且明确要求备份。RC 适合验证，不适合把家庭唯一图库当测试环境。"
  },
  {
    date: "2026-10-02",
    label: "OCT 02",
    pulse: "这一天最强的信号来自开发工具供应链：项目级信任、签名身份、锁文件哈希和 Agent 团队状态压缩开始成为默认工程问题，而不是事后补丁。",
    metrics: [
      { value: "5", label: "今日信号" },
      { value: "5", label: "本地可部署" },
      { value: "0", label: "具身进展" },
      { value: "2", label: "供应链修复" }
    ],
    items: [
      {
        category: "开发环境",
        level: "OCT 02 SECURITY RELEASE（中国时区）",
        title: "mise v2026.10.0：补上 .tool-versions 信任与签名身份校验",
        summary: "带 inline options 的 .tool-versions 现在必须显式 trust，避免恶意 api_url 把 GITHUB_TOKEN 发往其他主机；keyless cosign 会核对固定 signer identity，GitHub attestation workflow 匹配也改为路径段锚定。",
        why: "这是实际供应链修复，不只是新功能。使用 mise 管理 GitHub/aqua 工具和 CI 安装的用户应尽快升级并审计已信任项目；MISE_SAFE=1 仍会跳过 trust 检查，不应作为日常默认。版本还修复 musl、SLSA lock 和 backend switch。",
        meta: ["MIT", "Windows / Linux / macOS", "GHSA · cosign · attestation"],
        source: "https://github.com/jdx/mise/releases/tag/v2026.10.0"
      },
      {
        category: "Python 工具链",
        level: "OCT 02 RELEASE（中国时区）",
        title: "uv 0.12.22：workspace group 信息进入锁文件",
        summary: "锁文件开始记录 workspace member 的默认 dependency groups 与 Python 要求，frozen sync 会使用各成员记录的默认组；重新锁定时也会校验未变化 requirement 的既有 hash。",
        why: "这让 monorepo 的 CI 与本地环境更接近可复现，但不是自动安全审计。版本加入 CPython 3.10.22–3.14.8 和 UV_PYTHON_ARCH，覆盖 Windows ARM64 等场景；构建 uv 本身的最低 Rust 版本升至 1.97，使用源码构建者要先升级工具链。",
        meta: ["Apache-2.0 / MIT", "Windows / Linux / macOS", "lock hash · workspace groups"],
        source: "https://github.com/astral-sh/uv/releases/tag/0.12.22"
      },
      {
        category: "Python 工具链",
        level: "OCT 02 RELEASE（中国时区）",
        title: "Ruff 0.16.10：不在不可信工作区自动运行 uv format",
        summary: "Ruff server 停止在未信任工作区触发 uv format，并降低 diagnostics 内存；新增 Python 3.15 支持和 context-manager iterator annotation 预览规则。",
        why: "编辑器打开陌生仓库时，自动调用外部工具会扩大执行面，这项默认行为修正比新增 lint 规则更重要。预编译包覆盖 Windows、Linux、macOS 与多种架构；自己编译则要求 Rust 1.97+。",
        meta: ["MIT", "Windows / Linux / macOS", "untrusted workspace · LSP"],
        source: "https://github.com/astral-sh/ruff/releases/tag/0.16.10"
      },
      {
        category: "编码 Agent",
        level: "OCT 02 RELEASE",
        title: "Cline CLI 3.0.68：长时间 Agent Team 状态不再无限膨胀",
        summary: "团队成员流式输出时不再为每个 chunk 重写整份 team state；旧行为会让运行逐渐变慢，并让 ~/.cline/data/db/teams.db 增长到 GB 级。升级后首次打开会自动 compact 既有数据。",
        why: "这直接影响多 Agent 长任务的成本与失败恢复，而不是单纯换模型目录。自动压缩前仍应备份关键会话；模型目录默认值的变化不代表团队协作质量提升，权限、工作区冲突和任务回滚仍需单独设计。",
        meta: ["Apache-2.0", "CLI · 本地状态库", "Agent Team · 自动 compact"],
        source: "https://github.com/cline/cline/releases/tag/cli-v3.0.68"
      },
      {
        category: "计算机使用 Agent",
        level: "OCT 02 RELEASE（中国时区）",
        title: "Cua Sandbox 0.9.0：默认改为本地执行",
        summary: "Sandbox.create 改为默认 local，底层迁移到统一 Cua SDK，并移除 localhost module、computer_server 以及旧 http/local/websocket transports。",
        why: "默认本地有利于离线和数据边界，但这是 breaking change：依赖远端 sandbox 或旧 transport 的代码必须显式 local=False 并迁移 API。运行位置改变不等于权限自动收紧，仍要限制挂载目录、网络与桌面控制能力。",
        meta: ["MIT 为主 · 组件许可分区", "本地 sandbox", "breaking API change"],
        source: "https://github.com/trycua/cua/releases/tag/sandbox-v0.9.0"
      }
    ],
    deepDive: {
      title: "今日深挖：mise 的修复说明“签过名”不等于“签对人”",
      text: "旧 keyless cosign 路径只确认 bundle 能追溯到 Fulcio，任何 GitHub Actions workflow 都可能拿到这种证书；新版本才把 registry 声明的 signer identity、issuer 和 workflow 信息真正用于核验。配合 .tool-versions trust 修复，这提醒我们供应链验证至少要回答三个问题：谁签的、为哪个仓库/工作流签的、项目配置是否被用户信任。下一步应升级 mise、清点 trust 列表，并复核 MISE_SAFE 与 CI 中的例外。",
      source: "https://github.com/jdx/mise/releases/tag/v2026.10.0"
    },
    noise: "判断：Cline 同期更新的模型目录很容易吸引注意，但真正重要的是 team state 从 GB 级膨胀中恢复。模型名称变化不是 Agent 可靠性证据，状态持久化、隔离和回滚才是。"
  },
  {
    date: "2026-10-01",
    label: "OCT 01",
    pulse: "今天最明显的信号不是更大的模型，而是更可验证的执行层：视觉工具在压缩显存与提高确定性，LLM 运行时持续细化 GPU、WebGPU 与移动 DSP 路径，FPGA 项目则把物理采样和原始证据一起公开。",
    metrics: [
      { value: "8", label: "今日信号" },
      { value: "4", label: "本地可部署" },
      { value: "2", label: "硬件项目" },
      { value: "1", label: "具身进展" }
    ],
    items: [
      {
        category: "图像 / 视频生成",
        level: "SEP 29 RELEASE · 非今日发布",
        title: "ComfyUI v0.38.0",
        summary: "本地节点式生成工作流的大版本更新：改进 Qwen Image 2.1 的 KV 缓存位置、Transformer 编译、Tiny VAE 与 Union ControlNet，加入 w6a8 量化、NPU 异步权重卸载，并优化 SeedVR2、Lumina、Ming-image 和 Wan ID-V2V/VACE 路径。",
        why: "它把今天最相关的几条线索集中到一个成熟入口：更低内存、更灵活量化、图像修复/放大和视频工作流。Windows、Linux、macOS 均可本地运行，但显存取决于具体模型与量化；升级前应备份环境并核对自定义节点兼容性，因为同一版本也包含 API 节点和前端依赖更新。",
        meta: ["GPL-3.0", "Windows / Linux / macOS", "w6a8 · Tiny VAE · NPU offload"],
        source: "https://github.com/Comfy-Org/ComfyUI/releases/tag/v0.38.0"
      },
      {
        category: "视频工具",
        level: "SEP 30 RELEASE · TRENDING",
        title: "HyperFrames v0.8.99",
        summary: "把 HTML、CSS、媒体和可寻址动画确定性渲染成 MP4 的开源框架，提供本地 CLI 与面向 Agent 的工作流。新版本修复 Studio 中拖拽、旋转、裁剪、时间线移动和场景视频帧同步，并避免读取半写入的项目文件。",
        why: "适合把产品演示、讲解、字幕和 PR 变更自动做成可重复渲染的视频；Node.js 22+ 即可起步，Linux 版还固定了静态 FFmpeg。它不是文本生成视频模型，价值在可编辑、可重跑的渲染层；本地安装仍依赖浏览器/FFmpeg 工具链，快速迭代期要留意项目格式变化。",
        meta: ["Apache-2.0", "Node.js 22+ · 本地 CLI", "确定性渲染 · 非生成模型"],
        source: "https://github.com/heygen-com/hyperframes/releases/tag/v0.8.99"
      },
      {
        category: "FPGA / SystemVerilog",
        level: "SEP 30 PHYSICAL VALIDATION",
        title: "Open RF IP：可移植 DDS / FMCW Chirp",
        summary: "一套厂商无关的 SystemVerilog DDS/NCO 与 FMCW chirp 软核，在 Lattice CrossLink-NX LIFCL-40-EVN 上以 12 MHz 实测；通过 FT2232H 读取前 1,024 个 I/Q 样本，与独立 Python 模型逐样本完全一致。",
        why: "证据链难得完整：147 个测试、16 个 RTL/板卡运行器，公开原始二进制和 CSV；实现占 349 COMB、155 FF、3 EBR、0 DSP。nextpnr 给出的约 198.93 MHz 只是估算而非实测上限，验证也仅覆盖数字输出前缀，尚未测 DAC、频谱与相噪；仓库未声明许可证，复用前必须先确认授权。",
        meta: ["CrossLink-NX LIFCL-40", "Verilator · Yosys · nextpnr", "实板 1,024 样本 bit-exact"],
        source: "https://github.com/Cortex-Wave-Research/open-rf-ip"
      },
      {
        category: "FPGA / 边缘视觉",
        level: "SEP 30 VERIFIED PACKAGE",
        title: "VWW_B8：INT8 MobileNetV1 全网络上板",
        summary: "在 Kintex UltraScale+ xcku3p 上实现 96×96 的 INT8 MobileNetV1 人体存在检测，公开 bitstream、UART 程序、XSA 与模型哈希；20 张实图上板时，620 个逐层 CRC 和 80 个最终 INT8 输出均与 TFLite 参考一致。",
        why: "核心推理约 33.55 ms/图，但 115200 波特率 UART 上传与回传平均约 4.65 秒；20 张样本只得到 85% 准确率、70% person recall，不能代表通用精度。流程依赖 Vivado/Vitis/HLS 2020.1 和匹配板卡，本次包保留既有验证而非重新综合；未声明许可证，也未提供浮点训练权重。",
        meta: ["Kintex UltraScale+", "INT8 · 31 operators", "实板逐层 CRC 一致"],
        source: "https://github.com/Mosen-zhou/VWW_B8"
      },
      {
        category: "具身智能",
        level: "SEP 30 EXPERIMENTAL",
        title: "JEV Sees v0.1.0",
        summary: "一个面向机器人场景状态的视觉前端：本地 YOLO/CLIP 可处理图像、视频和 RGB-D，并维护目标跟踪与场景状态；在 RTX 4070 Ti Super 上，YOLOv8s 框检测约 19.5–22 ms，完整 RGB 流水线约 92–103 ms。",
        why: "它适合探索‘感知结果如何进入具身决策’，但不是 VLA，也没有公开真实机器人闭环验证。无 API key 时只能运行本地感知与跟踪，结构化判断依赖远程 JEV 服务；RGB-D 路径约 379–408 ms，首次使用还需下载权重。因此当前应视为实验组件，而非离线可部署的机器人栈。",
        meta: ["MIT · Python 3.10+", "YOLO / CLIP 本地感知", "无实机闭环证据"],
        source: "https://github.com/CharlesFeng0314/JEV_sees"
      },
      {
        category: "LLM 推理服务",
        level: "OCT 01 MAIN BRANCH",
        title: "vLLM：Kimi-K3 推测解码与 SM120 优化",
        summary: "主分支加入 Kimi-K3 的 FlashInfer speculative KDA 后端、面向 SM120 的 occupancy-adaptive Triton split-K，并减少流水线并行中已离开引擎请求的 sampled-token 广播；容器构建也开始预编译 Python bytecode。",
        why: "这是一组面向高吞吐服务端的细粒度更新，适合追踪新模型、Blackwell 级 GPU 和分布式推理的落地节奏；它不是正式 Release，也没有随提交给出统一端到端吞吐基准。生产环境应固定提交、复跑自己的延迟与并发测试，不能把单项内核优化直接等同于整体提速。",
        meta: ["Apache-2.0", "NVIDIA / CUDA · 服务端", "主分支提交 · 非正式版"],
        source: "https://github.com/vllm-project/vllm/commit/766b4ae54c491497306224ee4b316d9c2d57cd30"
      },
      {
        category: "端侧 LLM 推理",
        level: "OCT 01 BUILD b11310",
        title: "llama.cpp：WebGPU 与 Hexagon 路径继续收敛",
        summary: "b11310 附近的提交修复 WebGPU SSM_SCAN 绑定别名问题，并在前一批次优化 Qualcomm Hexagon 的 ALLREDUCE 安全 scatter；同时修复 CUDA 短行 iq4_nl 反量化和多模态投影下载参数。",
        why: "价值在于同一 C/C++ 运行时继续覆盖桌面 GPU、浏览器 WebGPU 和移动 DSP，而不只是新增模型名。llama.cpp 构建号发布非常频繁，单个自动构建不代表稳定版或普遍性能提升；端侧采用前应按目标后端固定版本，验证模型兼容、数值误差、内存峰值和持续吞吐。",
        meta: ["MIT", "CPU / CUDA / WebGPU / Hexagon", "高频构建 · 需锁定版本"],
        source: "https://github.com/ggml-org/llama.cpp/releases/tag/b11310"
      },
      {
        category: "精选资源 / Go",
        level: "SEP 27–OCT 01 CURATION",
        title: "Awesome Go：MCP、AI 与 SQL 工具条目更新",
        summary: "这一周期新增 protoc-gen-mcp、claude-code-go 与 dba SQL Query Builder 等条目，分别落在协议工具、AI 开发和数据库工具链方向，适合作为 Go 生态的低成本扫描入口。",
        why: "精选列表适合发现项目，不适合替代技术尽调：条目被合入只说明符合维护规则，并不证明安全、性能或长期维护性。建议把它当候选池，再回到原仓库核对许可证、发布节奏、测试、依赖和真实使用案例。",
        meta: ["MIT", "Go 生态索引", "收录不等于背书"],
        source: "https://github.com/avelino/awesome-go/commit/680bbe3cfbe964f3b51b76653bd87046a75120ef"
      }
    ],
    deepDive: {
      title: "今日深挖 · Open RF IP",
      text: "这个项目的长期价值不在仓库热度，而在验证方式：DDS/NCO 与 FMCW chirp 的 Python 参考、cocotb/Verilator 回归、Yosys/nextpnr 实现和 CrossLink-NX 物理采样被串成同一条可审计链。默认配置用 32 位相位累加器、10 位 LUT 地址和 14 位有符号 I/Q，在 12 MHz 下生成 500 kHz 到 2 MHz、10,000 样本的 chirp；板上抓取的前 1,024 个样本与独立模型零偏移、零误差。局限也必须保留：物理验证只覆盖数字路径和采样前缀，约 198.93 MHz 是工具估算而非测得 Fmax，生成 bitstream 未纳入仓库，且没有许可证。建议下一步先离线重跑 147 个测试并从源码重建 bitstream，再改变 chirp 配置与时钟做多组抓取；真正用于 RF 系统前，还要补 DAC、滤波、频谱纯度、杂散和相噪测量，并让维护者明确许可。",
      source: "https://github.com/Cortex-Wave-Research/open-rf-ip"
    },
    noise: "判断而非事实：今天 Trending 里最容易被高估的是把 HyperFrames 的高热度理解成‘新的生成式视频模型’。它实际是把已经创作好的 HTML/CSS/媒体确定性渲染成视频的工程层，价值真实但类别不同；同样，RoboDK 的 Agent Skills 仓库目前仍写着 Coming soon、尚无可用技能，因此没有纳入今日具身进展。"
  },
  {
    date: "2026-09-30",
    label: "SEP 30",
    pulse: "今天最清晰的增量来自工程可复现性：视觉与 FPGA 项目公开运行边界，AI 编辑器和编码 Agent 开始补强多代理、签名与会话可靠性，SQLite 的浏览器存储路径也在加固并发锁语义。",
    metrics: [
      { value: "9", label: "今日信号" },
      { value: "4", label: "本地可部署" },
      { value: "2", label: "硬件项目" },
      { value: "2", label: "具身进展" }
    ],
    items: [
      {
        category: "图像修复",
        level: "SEP 30 RELEASE",
        title: "Klarity v0.7.5.1",
        summary: "本地离线的图像/视频修复工具，把 NAFNet 去噪与去模糊、Real-HAT/Real-ESRGAN 超分和 RIFE 插帧放进 GUI 与 CLI；今天的版本提供 Windows、Linux CPU 安装包，并补上 FFmpeg 9 兼容、双平台 CI 和安装器修复。",
        why: "这是今天最容易直接试用的一项：预编译包不需要 Python 或 GPU，Lite 模型约 204 MB、最低约 4 GB 内存；Heavy 模型约 888 MB、建议 16 GB 内存。视频处理仍需 FFmpeg，CPU 输出质量不变但速度会明显慢于从源码配置 CUDA。",
        meta: ["MIT 主程序", "Windows / Linux CPU 包", "Lite 204 MB · Heavy 888 MB"],
        source: "https://github.com/HAKORADev/Klarity/releases/tag/v0.7.5.1"
      },
      {
        category: "超分辨率",
        level: "SEP 29 CODE + WEIGHTS",
        title: "FluxFlow",
        summary: "面向天文图像的保守流匹配超分，公开了训练、推理、评测代码和 2×/4× 的 epoch-300 权重；推理用观测一致性修正约束生成结果，并同时评估 PSNR/SSIM、源通量误差与目标检测 F1。",
        why: "它的价值在于没有只给视觉样例，而是把物理观测模型和源检测指标放进复现路径。默认环境是 Python 3.10+、PyTorch CUDA 11.8，CPU 理论可装但不适合批量；训练数据未随仓库提供，根目录也未声明许可证，因此更适合研究验证，暂不宜直接用于生产。",
        meta: ["2× / 4× 权重开放", "Python + CUDA 11.8", "数据与许可证需另核对"],
        source: "https://github.com/I2WM/FluxFlow"
      },
      {
        category: "FPGA / VHDL",
        level: "SEP 29 NEW",
        title: "ChromatiX",
        summary: "把 ModRetro Chromatic 的 Gowin GW5A-25 FPGA 设计重建为 LiteX 工程：开放 PSRAM、视频、系统监控和 USB 2.0 路径，并增加 320×288 UVC 采集、虚拟卡带、USB 调试桥及 VexRiscv BIOS 模式。",
        why: "它把硬件、固件、Verilator/GHDL 仿真和自动截图/按键测试连成一条可检查链路；但完整综合仍要求 Gowin EDA 1.9.12.04，README 所称预编译 bitstream 在当前 GitHub Releases 中尚未见到对应资产，刷写前应先确认文件、备份原始镜像并验证恢复流程。",
        meta: ["GW5A-25 · LiteX", "Gowin EDA + openFPGALoader", "GPL-3.0 / BSD-2-Clause"],
        source: "https://github.com/enjoy-digital/chromatix"
      },
      {
        category: "FPGA / VHDL",
        level: "SEP 28 · 非今日发布",
        title: "RTL MBIST Fault Coverage",
        summary: "一套 64×8 March C− 内存自测控制器与独立事务检查器，在 Artix-7 XC7A35T 上完成 50 MHz 实现，并用 XSim/Icarus 自动覆盖四类共 2,048 个单故障实例；还给出 Nangate45 综合与门级回归。",
        why: "证据比热度更重要：无 ILA 的正常构建为 98 LUT、63 寄存器、1 个 RAMB18，WNS +14.474 ns；三次正常板测 PASS、两次受控故障 FAIL，ILA 核对全部 640 个请求。限制是故障模型仍不含耦合故障，ASIC 结果只是布局前估计，仓库尚未声明许可证。",
        meta: ["Artix-7 · 50 MHz", "实板 ILA + 2,048 故障实例", "许可证未声明"],
        source: "https://github.com/HugoHuang-dev/rtl-mbist-fault-coverage"
      },
      {
        category: "具身智能",
        level: "SEP 29 LEARNING KIT",
        title: "robolings",
        summary: "把机器人学习拆成 43 个可补全的小函数，覆盖旋转、运动学、灵巧手、控制、模仿学习、扩散策略和流匹配；只依赖 NumPy，完整测试不到一秒，并提供中文题面与参考解。",
        why: "适合想真正理解 action chunking、DDIM、阻抗控制等基础组件的人，在普通电脑上即可运行；它明确没有 GPU、仿真器、感知或实体机器人闭环，因此应视为教学与单元测试材料，而不是可部署的 VLA 或实机控制栈。",
        meta: ["MIT", "Python 3.10+ · NumPy", "无 GPU / 无仿真 / 无实机"],
        source: "https://github.com/12-Twelve-12/robolings"
      },
      {
        category: "具身智能",
        level: "SEP 30 SOURCE UPDATE",
        title: "Autonomous OS 关机可靠性更新",
        summary: "面向 Autonomous Lamp、Reachy Mini 等实体平台的机器人软件栈，今天修复 HAL 关机完成状态与延迟 RGB 帧重新点亮 LED 的问题，并加入 HAL 退出后的 Lamp LED blackout 服务及自动测试。",
        why: "这类关机边界处理不如新模型醒目，却是实体设备安全与可预期行为的一部分。项目支持 Raspberry Pi 4/5、CM4、OrangePi 4 Pro 等板卡，但模型推理可依赖远程服务；本次是主分支提交而非新标签，公开证据以代码和自动测试为主，未见针对该改动的新实机测试报告。",
        meta: ["Lamp / Reachy Mini 等", "Pi / OrangePi", "源码更新 · 非新 Release"],
        source: "https://github.com/autonomous-ai/autonomous-os/commit/92fffbd"
      },
      {
        category: "AI 编程编辑器",
        level: "SEP 30 RELEASE",
        title: "Zed v1.22.0",
        summary: "Zed 的稳定版为新 subagent 增加按次选模型与自动上下文压缩，动态获取 OpenCode 模型列表，并加入命令行 diff 的 unified/split 切换；Windows 同时补上 Mica 背景和多项高 DPI、UNC 路径与任务路径修复。",
        why: "这是 AI 编程从单对话走向多代理编排的具体产品化信号，且编辑器本体仍能本地运行；模型能力通常需要外部提供商或自带密钥。版本也调整了 Threads Sidebar 配置和部分快捷键，升级前应查看 breaking notices，并用真实仓库测试子代理、终端和 worktree 行为。",
        meta: ["GPL-3.0", "Windows / macOS / Linux", "Subagent · BYOK · OpenCode"],
        source: "https://github.com/zed-industries/zed/releases/tag/v1.22.0"
      },
      {
        category: "编码 Agent",
        level: "SEP 30 RELEASE",
        title: "OpenCode v1.18.34",
        summary: "开源终端编码 Agent 的维护版为模型请求补上命名空间、会话和父会话身份头，并重新签名 macOS 27+ 的本地构建与发布二进制；还修复 Windows 路径分隔符下的插件名解析。",
        why: "更新不大，但会直接影响多会话追踪、插件状态和 macOS 可执行性。它并没有带来新的自主编程能力；真正采用时仍应关注模型成本、命令审批、工作区隔离和失败恢复，而不是把版本号或演示等同于可靠自动化。",
        meta: ["MIT", "终端 / 桌面", "会话身份 · macOS 签名"],
        source: "https://github.com/anomalyco/opencode/releases/tag/v1.18.34"
      },
      {
        category: "数据库内核 / WASM",
        level: "SEP 30 SOURCE UPDATE",
        title: "SQLite：浏览器 kvvfs 锁语义加固",
        summary: "SQLite 的 JS/WASM kvvfs 路径重做 xLock、xUnlock、xCheckReserved 与 xSleep，并补充同一存储被多个连接访问时的锁错误测试；同时新增不抛异常的 Stmt.resetNoThrow()。",
        why: "这类改动展示了经典数据库如何把文件锁语义映射到浏览器存储，是源码精读的好切口；提交说明也明确早期重构本身并不能证明正确性，测试随后才补上。kvvfs 的并发边界不同于原生文件系统，应用仍要验证多标签页、崩溃恢复和持久化语义。",
        meta: ["Public Domain", "SQLite WASM / JavaScript", "源码提交 · 非 Release"],
        source: "https://github.com/sqlite/sqlite/commit/ca9a8adfa422a633ec2267dc09c815a51ceb8376"
      }
    ],
    deepDive: {
      title: "今日深挖 · ChromatiX",
      text: "ChromatiX 值得长期跟踪，因为它不只是移植一个 Game Boy 核，而是在消费级 FPGA 产品上把 LiteX SoC、PSRAM、USB 2.0、视频、固件和自动化测试串起来。USB CDC 调试桥可以模拟按键、读取状态和 PSRAM，UVC 能捕获画面，Verilator/GHDL 仿真还能复用 ROM、按键脚本与 PNG 帧，这让回归测试有机会从‘看屏幕’变成可自动判定。局限同样明确：目标器件是特定的 GW5A-25，完整构建仍依赖指定版本的 Gowin EDA；Game Boy 核及生成 bitstream 受 GPL 约束；当前 Releases 页面只见媒体资产，README 所述预编译 bitstream 尚需维护者补齐或用户自行构建。建议下一步先跑 Verilator 的 stripes ROM 测试并确认 CI，再核对 release 校验值；只有在备份原厂 flash、确认 JTAG 恢复和 USB 枚举后，才在实机上尝试 standard 构建。",
      source: "https://github.com/enjoy-digital/chromatix"
    },
    noise: "判断而非事实：今天 Trending 仍主要由通用 Agent、下载器和课程项目占据，昨日已收录的 VoiceStudio 继续上榜但没有足够新的技术进展，因此不重复。另一个容易被高估的信号是把 README 中的‘预编译可用’直接当成已经可下载：ChromatiX 当前 Releases 页面只显示媒体包，真正可刷写资产仍需核验；文档承诺不能替代可校验的发布物。"
  },
  {
    date: "2026-09-29",
    label: "SEP 29",
    pulse: "今天的高价值更新集中在“把能力变成可执行工具”：超分出现自包含二进制，Agent 开发开始沉淀规范驱动流程，自托管 Git 与 Kubernetes 则把安全边界和下一代基础设施变化推到可测试版本。",
    metrics: [
      { value: "8", label: "今日信号" },
      { value: "5", label: "本地可部署" },
      { value: "0", label: "硬件项目" },
      { value: "1", label: "具身进展" }
    ],
    items: [
      {
        category: "超分辨率",
        level: "SEP 28 RELEASE",
        title: "swin2sr-rs v0.2.0",
        summary: "用 Rust 和 CUDA 独立实现 Swin2SR 推理，提供单一自包含二进制、CPU 回退、自动分块和 safetensors 权重，覆盖经典、真实世界、压缩图像与轻量模型的 2×/4× 超分。",
        why: "它不要求 Python、PyTorch、ONNX Runtime，甚至运行时不要求安装 CUDA Toolkit，适合离线 CLI 与批处理；但当前预编译版仅面向 Linux x86-64，GPU 至少需计算能力 6.1，项目很新且尚缺跨平台与广泛质量基准。",
        meta: ["MIT", "Linux x86-64", "CPU / CUDA · 19–82 MiB 权重"],
        source: "https://github.com/jacobsparts/swin2sr-rs/releases/tag/v0.2.0"
      },
      {
        category: "图像生成",
        level: "SEP 27 RELEASE",
        title: "InvokeAI 6.14.2",
        summary: "成熟的本地生成式视觉工作台加入 Canvas 自定义字体与 Krea-2 参考图风格迁移，并修复路径穿越校验、量化 Qwen2.5-VL 编码器显存回收、GGUF orig_shape 兼容等问题。",
        why: "这次不是模型级突破，而是会直接影响生产稳定性和显存占用的维护版；适合已经在本机用节点工作流、局部重绘和画布编辑的创作者，Windows、macOS、Linux 可通过 Launcher 安装，实际显存仍取决于所选模型与量化。",
        meta: ["Apache-2.0 主代码", "Win / macOS / Linux", "本地 Web UI · 安装成熟"],
        source: "https://github.com/invoke-ai/InvokeAI/releases/tag/v6.14.2"
      },
      {
        category: "视频 / 3D",
        level: "CODE RELEASE",
        title: "VGGT-Diff",
        summary: "把视觉几何模型与扩散视频模型结合，用稀疏多视图和相机轨迹生成新视角视频；官方示例以 6 张来源图和一条 80 帧轨迹作为输入。",
        why: "几何条件有望减少纯视频扩散在视角变化时的结构漂移，但目前项目自己的半分辨率、全分辨率权重仍标为 TODO，无位姿版本也未开放；还需申请 1B 规模基础权重并配置 Python/CUDA，现阶段更适合研究复现而非即装即用。",
        meta: ["研究用途 / 非商业", "Python + CUDA", "关键项目权重待发布"],
        source: "https://github.com/chenkangjie1123/VGGT-Diff"
      },
      {
        category: "具身智能",
        level: "REAL ROBOT STACK",
        title: "Franka Stack",
        summary: "一套面向 Franka Panda 的端到端实机工程栈，串起 GELLO/VR 示教、LeRobot v2.1 数据转换、OpenPI π0.5 训练与部署，并给出 1 kHz 底层控制、双 RGB 采集和 20 Hz 轨迹记录配置。",
        why: "比单个演示更有价值的是 shadow→armed 安全门控、看门狗、急停与回环检查都进入部署路径；但仓库目前只有早期提交，ROS 2、生产 GPU 训练和可直接复用的结果权重仍不完整，作者也明确说明实体复现依赖具体硬件与网络配置。",
        meta: ["Apache-2.0", "Franka Panda + PREEMPT_RT", "实机路径开放 · 结果权重未给"],
        source: "https://github.com/Loule0-0/franka-stack"
      },
      {
        category: "Agent 开发方法",
        level: "SEP 29 RELEASE",
        title: "GitHub Spec Kit v1.0.13",
        summary: "规范驱动开发工具新增内置 GitHub 扩展，把 taskstoissues 从核心能力逐步迁出，并补充 MiniMax Code 集成、OpenSpec 与测试验证扩展，以及 Windows 上 copilot.exe 检测和非 ASCII 配置合并修复。",
        why: "它关注的是在编码 Agent 之前先固定意图、规范、计划和任务，而不是再造一个模型客户端；适合多人项目或需要审计的 Agent 工作流。扩展目录仍是快速增长的生态，安装社区扩展前要核对维护者、脚本权限和版本锁定。",
        meta: ["MIT", "Python CLI · uv 安装", "规范驱动 Agent SDLC"],
        source: "https://github.com/github/spec-kit/releases/tag/v1.0.13"
      },
      {
        category: "自托管 Git",
        level: "SEP 29 MAJOR RELEASE",
        title: "Gitea v28.0.0",
        summary: "自托管 Git 平台的大版本把 Git 网络操作统一通过内部代理并新增 egress 配置，拒绝 push 中无效或重复对象；Actions 增加旧运行记录保留天数，同时包含大量仓库、Diff、包注册表和前端重构。",
        why: "对内网代码托管，出站控制和 Git 对象校验比新界面更关键。该版本含 breaking changes，不能直接当普通补丁升级；应先备份数据库与仓库，在副本环境核对反向代理、Actions runner、对象存储、迁移任务和自定义配置。",
        meta: ["MIT", "Go · Linux / Docker", "大版本 · 需迁移演练"],
        source: "https://github.com/go-gitea/gitea/releases/tag/v28.0.0"
      },
      {
        category: "云原生 / Kubernetes",
        level: "SEP 29 ALPHA",
        title: "Kubernetes v1.38.0-alpha.1",
        summary: "Kubernetes 1.38 开发周期的首个 alpha 二进制与变更日志开放，为集群管理员和生态维护者提供早期兼容性测试入口。",
        why: "它适合验证 CRI、CSI、网络插件、控制器和 API 兼容，不适合生产集群。alpha 标签意味着功能、API 与行为仍可能改变；应只在隔离测试集群中运行，并以官方 CHANGELOG 和增强提案为准，不要用发布日期推断稳定性。",
        meta: ["Apache-2.0", "控制面 / 节点二进制", "Alpha · 禁止生产"],
        source: "https://github.com/kubernetes/kubernetes/releases/tag/v1.38.0-alpha.1"
      },
      {
        category: "Python 工具链",
        level: "SEP 29 RELEASE",
        title: "uv 0.12.21",
        summary: "Python 项目与环境工具更新内置 CPython 的 OpenSSL 至 3.5.9，修复 uv python pin --rm 误删全局 .python-versions 的风险，并继续精简 lockfile 中的冗余运行时约束。",
        why: "对日常开发最直接的价值是跨 Windows、macOS、Linux 的单文件安装和可验证制品；本次属于稳健维护而非性能跃迁。团队升级时仍应提交 uv.lock、在 CI 重建环境，并验证私有索引、预发布约束与 Python pin 行为。",
        meta: ["Apache-2.0 / MIT", "Win / macOS / Linux", "预编译二进制 + attestation"],
        source: "https://github.com/astral-sh/uv/releases/tag/0.12.21"
      }
    ],
    deepDive: {
      title: "今日深挖 · swin2sr-rs",
      text: "swin2sr-rs 的长期价值不在提出新的超分网络，而在把已有 Swin2SR 权重做成低摩擦的本地执行层：模型用 safetensors，CPU 与 CUDA 共用一个二进制，自动分块可控制峰值内存，部署时不再携带整套 Python/深度学习框架。代价也很清楚：分块边缘缺少全图上下文，结果可能与整图模式存在可测差异；当前输入输出聚焦 PNG，预编译平台主要是 Linux，模型质量上限仍受既有 Swin2SR 检查点限制。建议先用 realworld-x4 在自己的退化图像上记录延迟、峰值 RAM/VRAM、接缝和 NIQE/LPIPS，再决定是否接入生产；视频场景则应与 fast-rtxvsr 的全 GPU 管线分开评估。",
      source: "https://github.com/jacobsparts/swin2sr-rs"
    },
    noise: "判断而非事实：今天 GitHub Trending 的热度仍被通用 Agent 与课程/效率工具占据，star 增长与本期关注方向的技术增量关系很弱。VGGT-Diff 的展示也可能被高估：代码开放是积极信号，但关键项目权重仍是 TODO，不能把演示等同于第三方已经可复现。过去 24–72 小时未发现同时具备器件支持、工具链、时序/资源数据与复现条件的高信号 FPGA/VHDL 发布，因此今天不强行凑项。"
  },
  {
    date: "2026-09-28",
    label: "SEP 28",
    pulse: "今天最清晰的信号是本地能力开始分层：Ollama 把决策模型做成结构化 API，CrewAI 补齐评测与追踪，自托管相册则继续用小版本修复长期运行稳定性；生成与具身工具仍在向个人设备靠拢。",
    metrics: [
      { value: "8", label: "今日信号" },
      { value: "6", label: "本地可部署" },
      { value: "1", label: "硬件项目" },
      { value: "1", label: "具身进展" }
    ],
    items: [
      {
        category: "本地部署",
        level: "TRENDING TODAY",
        title: "VoiceStudio",
        summary: "今天 GitHub Trending 中与个人设备最相关的项目：把语音克隆、语音设计、视频配音、听写、转录和有声书制作收进同一个本地优先桌面应用，并提供本地 API 与 MCP。",
        why: "它覆盖 Windows、macOS、Linux 与 Docker，默认工作流在本机运行，远程服务可选；但各语音引擎的显存、磁盘与许可证并不统一，项目宣称的 646 种语言也不代表每个引擎都具备同等质量。",
        meta: ["AGPL-3.0", "Win / macOS / Linux", "模型许可需单查"],
        source: "https://github.com/debpalash/VoiceStudio"
      },
      {
        category: "具身智能",
        level: "RECENT · 非今日发布",
        title: "FluxVLA",
        summary: "面向 VLA 的一站式工程平台，覆盖数据、训练、仿真评测与真实机器人部署；公开了移动操作、桌面整理、叠衣与取包等实体机器人演示，并给出 LIBERO 对比结果。",
        why: "价值在于工程闭环而非单个 SOTA 数字。公开基准主要来自仿真，实体演示尚不足以证明跨场景鲁棒性；评估时应继续核对机器人平台、传感器同步、控制频率与失败案例。",
        meta: ["Apache-2.0", "代码开放", "仿真基准 + 实机演示"],
        source: "https://github.com/InternRobotics/FluxVLA"
      },
      {
        category: "3D 生成",
        level: "SEP UPDATE · 非今日发布",
        title: "Pixal3D 多视图推理",
        summary: "Pixal3D 在 9 月开放多视图推理：输入带相机位姿的多张环绕图，直接生成 GLB；单图、训练代码、数据准备工具和低显存模式也已开放。",
        why: "相较单图猜测遮挡区域，多视图更接近可用于资产制作的输入条件。安装仍依赖 TRELLIS.2、CUDA、NATTEN 与独立权重，低显存模式只说明降低峰值，并未给出消费卡最低显存承诺。",
        meta: ["MIT", "NVIDIA CUDA", "1024 低显存 / 1536 标准"],
        source: "https://github.com/TencentARC/Pixal3D"
      },
      {
        category: "图像生成",
        level: "NEW · EXPERIMENTAL",
        title: "Ming Image Prompt Builder",
        summary: "9 月 26 日新建的 ComfyUI 节点，用画框和图层顺序构造 Ming-Image-0.1-Design 的结构化 JSON 提示，并输出布局预览与边界框。",
        why: "它把复杂版式提示变成可视化编辑，适合海报与含文字画面；但目前只有少量提交，不负责模型加载、采样或增强，几何框也只是提示而非确定性约束。",
        meta: ["GPL-3.0", "ComfyUI 自定义节点", "无额外模型下载"],
        source: "https://github.com/NidAll/comfyui-ming-image-prompt-builder"
      },
      {
        category: "FPGA / VHDL",
        level: "SEP 20 · 非今日发布",
        title: "NEORV32 v1.13.6",
        summary: "VHDL RISC-V 软核的 9 月维护版，优化比较运算时序与多个外设面积，重做 AXI bridge 并加入数据缓冲以处理 back pressure，同时扩展 Verilog 流程和 GPIO 回环验证。",
        why: "这是可复现的 RTL 与总线可靠性改进，而不是概念演示；不过发布说明没有给出具体 FPGA 型号上的 Fmax、LUT/FF 或功耗增量，迁移前仍应在目标器件上重新综合和跑回归。",
        meta: ["BSD-3-Clause", "VHDL 软核", "AXI / 面积 / 时序改进"],
        source: "https://github.com/stnolting/neorv32/releases/tag/v1.13.6"
      },
      {
        category: "本地 LLM 推理",
        level: "SEP 28 RELEASE",
        title: "Ollama v0.35.0：Decision Models API",
        summary: "Ollama 新增 /v1/systemone，为 Nimble、Tev1 等 decision model 返回选项、概率与分数，而不是自由文本；可用于工单分类、模型路由和内容判定，并修复 MLX 模型下载卡死与 macOS 更新状态问题。",
        why: "结构化概率输出比提示大模型生成 JSON 更容易进入规则与监控系统，且服务仍可在本机运行。可用模型、内存和加速后端决定实际门槛；概率也不是天然校准的置信度，上线前应在自己的数据上测准确率、校准误差与拒答阈值。",
        meta: ["MIT", "Windows / macOS / Linux", "本地 API · MLX / GPU / CPU"],
        source: "https://github.com/ollama/ollama/releases/tag/v0.35.0"
      },
      {
        category: "多 Agent 框架",
        level: "SEP 28 RELEASE",
        title: "CrewAI 1.15.23",
        summary: "多 Agent 编排框架加入 Gemini 3.8 Flash，支持对最近一次追踪运行执行 crewai eval，并在 trace 中记录声明的输出格式与实际结果；同时修复限流重试、Bedrock 异步回退、SQLite 连接和 Selenium 复用。",
        why: "真正值得关注的是评测与追踪进入 CLI/TUI，而不是 Agent 数量。框架本身可本地安装，但模型通常来自本地或云端提供商；复杂 crew 仍可能放大延迟、成本和不可预测性，采用前应从单 Agent 基线与可重复任务集开始。",
        meta: ["MIT", "Python 3.10–3.13", "Tracing · Eval · Flow"],
        source: "https://github.com/crewAIInc/crewAI/releases/tag/1.15.23"
      },
      {
        category: "自托管相册",
        level: "SEP 28 PATCH",
        title: "Immich v3.2.4",
        summary: "自托管照片与视频管理平台的小版本主要通过依赖更新修复用户观察到的内存泄漏，并修复移动端同步状态页在计数查询失败后空白的问题。",
        why: "这不是新功能发布，却直接关系到家庭服务器的长期稳定性。Immich 仍建议在升级前完整备份数据库与媒体库；该版本紧邻 v3.3 候选版，稳健用户应先看迁移说明并观察后续补丁，而不是因为版本新就立即跨大版本。",
        meta: ["AGPL-3.0", "Docker · Linux 服务器", "内存泄漏修复"],
        source: "https://github.com/immich-app/immich/releases/tag/v3.2.4"
      }
    ],
    deepDive: {
      title: "今日深挖 · VoiceStudio",
      text: "VoiceStudio 的长期价值在于把分散的本地语音模型包装成桌面工作台，而不是绑定单一模型：用户可以在同一界面完成克隆、配音、批处理，并让本机 Agent 通过 API/MCP 调用。隐私和离线性因此更可控，但‘一站式’也带来模型碎片化：例如某些引擎需要约 12–16 GB CUDA 显存或约 9–12 GB 磁盘，Apple Silicon 可走 MPS/MLX，而 Intel Mac 的本地后端受限；代码为 AGPL-3.0，各模型仍有独立商业条款。建议先从默认引擎和短音频 smoke test 开始，确认语言质量、实时系数、显存峰值与授权，再下载更大的克隆模型；若开放远程访问，还要为 API 加密钥并限制可信网络。",
      source: "https://github.com/debpalash/VoiceStudio"
    },
    noise: "判断而非事实：今天 Trending 的巨大 star 增量仍主要集中在通用 Agent 管理与记忆项目，热度不能替代与你关注方向的技术增量；即使是 VoiceStudio，‘646 种语言’也更像多引擎覆盖范围，不能直接等同于 646 种语言都达到可用质量。今天未发现值得强行收录的 24–72 小时内超分新发布；FPGA 项仅保留一条 9 月 20 日的实质更新并明确标注日期。"
  },
  {
    date: "2026-09-27",
    label: "SEP 27",
    pulse: "视觉生成与具身智能正在共同转向端侧推理；与此同时，开发环境与终端工具也在优化高频交互和安全回滚，真正的竞争点从功能清单移向运行时、硬件适配与可复现性。",
    metrics: [
      { value: "9", label: "今日信号" },
      { value: "6", label: "本地可部署" },
      { value: "2", label: "硬件项目" },
      { value: "3", label: "具身进展" }
    ],
    items: [
      {
        category: "具身智能",
        level: "HIGH SIGNAL",
        title: "Embodied.cpp",
        summary: "面向 VLA 与世界—动作模型的 C++ 推理运行时，支持 CPU、CUDA、NPU 和 GGUF。9 月新增 Xiaomi-Robotics-0、TurboVLA 与 X-VLA，并提供 LIBERO 评测。",
        why: "像具身智能领域的 llama.cpp：重点不在发布另一个模型，而在让现有模型更容易量化、部署和比较。",
        meta: ["Apache-2.0", "Q4–Q8", "CPU / GPU / NPU"],
        source: "https://github.com/SEU-PAISys/Embodied.cpp"
      },
      {
        category: "图像生成",
        level: "DEPLOYABLE",
        title: "MFLUX",
        summary: "Apple MLX 原生的图像与视频生成工具链，覆盖 FLUX.2、Z-Image、Qwen Image 2.1、Ming-Image，并可用 SeedVR2 做超分。",
        why: "对 M 系列 Mac 用户，这是绕开 CUDA 重型环境、快速尝试新视觉模型的实用途径。",
        meta: ["Apple Silicon", "量化", "LoRA / ControlNet"],
        source: "https://github.com/mflux-community/mflux"
      },
      {
        category: "移动部署",
        level: "EXPERIMENTAL",
        title: "Nightmare Mobile",
        summary: "在 Android 手机上运行的节点式图像工作流，支持文生图、局部重绘、超分、FLUX.2、Z-Image 与视频生成，计算由高通 Hexagon NPU 完成。",
        why: "端侧生成正在从单一按钮应用走向可组合工作流，但高端 Snapdragon 门槛和非商业许可证需要注意。",
        meta: ["Android 12+", "Snapdragon", "CC BY-NC 4.0"],
        source: "https://github.com/AbrahamPaulJ/nightmare-mobile"
      },
      {
        category: "超分辨率",
        level: "BENCHMARKED",
        title: "fast-rtxvsr",
        summary: "面向 Windows RTX 显卡的视频超分 CLI，解码、VSR 与编码全程留在 GPU，避免 PNG 往返和额外服务器。",
        why: "作者在 RTX 5060 Ti 16GB 上报告 768×1344 到 1080×1920 约 26.7 fps，适合实际批处理。",
        meta: ["Windows", "NVIDIA RTX", "CUDA / VFX"],
        source: "https://github.com/glarsson/fast-rtxvsr"
      },
      {
        category: "FPGA / VHDL",
        level: "WATCH",
        title: "OpenCircuitX",
        summary: "把 VHDL/Verilog 编辑、GHDL 仿真、波形、RTL 视图和 FPGA 工具链收拢到一个桌面应用，Windows 已提供安装包。",
        why: "目标是降低开源 FPGA 工具链的使用门槛；当前重点器件为 iCE40 与 ECP5，成熟度仍需实际项目验证。",
        meta: ["MIT", "Windows", "iCE40 / ECP5"],
        source: "https://github.com/openlab-x/OpenCircuitX"
      },
      {
        category: "FPGA / VHDL",
        level: "VERIFIED",
        title: "OpenJLS",
        summary: "开放的 VHDL JPEG-LS 无损编码器 IP，强调跨厂商综合，并以独立参考编码器进行逐字节验证。",
        why: "相比只展示波形或板上演示的项目，它把验证报告和工具链依赖写得更完整，适合评估图像链路硬件加速。",
        meta: ["VHDL", "JPEG-LS", "多工具链"],
        source: "https://github.com/isentropic-fpga/OpenJLS"
      },
      {
        category: "具身智能",
        level: "DATA RELEASE",
        title: "AGIBOT WORLD 2026",
        summary: "开放 11,430 条真实机器人轨迹，包含专家示范、自主成功与失败、干扰和人工纠正，而不是只保留成功样本。",
        why: "失败状态和人工接管数据，能直接支持奖励模型、错误识别、恢复策略与风险预警研究。",
        meta: ["真实机器人", "11,430 轨迹", "含失败与纠正"],
        source: "https://agibot.com/article/231/detail/95.html"
      },
      {
        category: "开发环境 / CLI",
        level: "SEP 27 RELEASE",
        title: "mise v2026.9.15",
        summary: "多语言版本、任务与环境管理工具开始把 vfox 安装的工具打进 OCI 镜像，并显著缩短 shell prompt、cd 与设置加载路径；dotfiles 的 include/exclude 改为更接近 .gitignore 语义，修复回滚可能误删活动文件的边界情况。",
        why: "它适合替代一部分 nvm、pyenv、asdf 与零散任务脚本，但功能面很宽，配置错误也会影响整个开发环境。该版改变任务校验与模式匹配行为，升级前应运行 mise doctor 和任务验证，在测试目录演练 dotfiles capture/rollback，并固定团队使用的插件来源。",
        meta: ["MIT", "Windows / macOS / Linux", "工具版本 + 任务 + 环境"],
        source: "https://github.com/jdx/mise/releases/tag/v2026.9.15"
      },
      {
        category: "终端 / Shell",
        level: "SEP 27 MAIN BRANCH",
        title: "Starship：Jujutsu VCS 状态进入提示符",
        summary: "Starship 主分支为 vcs 模块加入 Jujutsu 支持，并修复指向仓库子目录的符号链接渲染及 Nim 项目目录检测；更新面向高频 shell 提示符，而不是新增独立命令。",
        why: "对采用 jj 或混合 Git/Jujutsu 工作流的人很实用，但这是主分支提交，尚不能等同于稳定版已包含。提示符每次执行都会进入交互热路径，建议等正式发布或自行固定提交后，测量大型仓库、网络文件系统和多模块配置下的启动延迟。",
        meta: ["ISC", "跨 Shell / 跨平台", "Jujutsu · 未发布提交"],
        source: "https://github.com/starship/starship/commit/131bf9552d7e927607e155ea3a9b8c8a170a0356"
      }
    ],
    deepDive: {
      title: "今日深挖 · Embodied.cpp",
      text: "具身模型正在经历与早期大语言模型相似的阶段：研究代码能跑，但部署环境碎片化、显存需求高、不同实现难以公平比较。Embodied.cpp 的价值在于把 VLA 与世界模型转换为 GGUF，并为多种模型提供统一的 C++ 运行时和评测边界。它报告的延迟与显存下降很有吸引力，但目前主要证据仍来自标准基准和项目演示；真实机械臂的控制频率、传感器同步、安全停机及跨平台迁移仍需要单独验证。建议先用 LIBERO 或 RoboTwin 复现实验，再决定是否接入实体硬件。",
      source: "https://github.com/SEU-PAISys/Embodied.cpp"
    },
    noise: "高 stars 不等于高相关性。今日 GitHub Trending 前列主要是通用 Agent 管理与记忆项目；它们很热门，但与视觉生成、FPGA 或具身部署没有直接技术增量，因此不进入核心推荐。"
  }
];
