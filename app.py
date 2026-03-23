import tempfile
from pathlib import Path

import gradio as gr
from TTS.api import TTS


MODEL_NAME = "tts_models/multilingual/multi-dataset/xtts_v2"


def _load_model() -> TTS:
    """Load XTTS model once and cache in Gradio state."""
    return TTS(model_name=MODEL_NAME)


def synthesize_text(
    text: str,
    reference_audio: str,
    language: str,
    model_state: TTS | None,
):
    if model_state is None:
        model_state = _load_model()

    text = (text or "").strip()
    if not text:
        raise gr.Error("Vui lòng nhập văn bản cần đọc.")

    if not reference_audio:
        raise gr.Error("Vui lòng tải lên file giọng mẫu (mp3/wav/m4a).")

    output_dir = Path(tempfile.gettempdir()) / "voice_clone_outputs"
    output_dir.mkdir(parents=True, exist_ok=True)
    output_file = output_dir / "cloned_tts_output.wav"

    model_state.tts_to_file(
        text=text,
        speaker_wav=reference_audio,
        language=language,
        file_path=str(output_file),
    )

    return str(output_file), model_state


LANGUAGES = {
    "Tiếng Việt": "vi",
    "English": "en",
    "日本語": "ja",
    "한국어": "ko",
    "中文": "zh-cn",
}


with gr.Blocks(title="Windows Voice Cloning TTS") as demo:
    gr.Markdown(
        """
        # Ứng dụng đọc văn bản theo giọng mẫu (Voice Cloning)
        - Tải file giọng mẫu (`.mp3/.wav/.m4a`).
        - Nhập văn bản cần đọc.
        - Ứng dụng tạo file WAV theo giọng người trong file mẫu.
        """
    )

    model_state = gr.State(value=None)

    with gr.Row():
        with gr.Column(scale=1):
            reference_audio = gr.Audio(
                type="filepath",
                label="File giọng mẫu (mp3/wav/m4a)",
            )
            language_name = gr.Dropdown(
                choices=list(LANGUAGES.keys()),
                value="Tiếng Việt",
                label="Ngôn ngữ đọc",
            )
        with gr.Column(scale=2):
            text_input = gr.Textbox(
                lines=8,
                placeholder="Nhập nội dung muốn đọc...",
                label="Văn bản",
            )
            synth_btn = gr.Button("Tạo giọng đọc", variant="primary")

    output_audio = gr.Audio(label="Kết quả giọng đọc", type="filepath")

    synth_btn.click(
        fn=lambda txt, ref, lang_label, state: synthesize_text(
            txt, ref, LANGUAGES[lang_label], state
        ),
        inputs=[text_input, reference_audio, language_name, model_state],
        outputs=[output_audio, model_state],
    )


if __name__ == "__main__":
    # share=False để chạy cục bộ trên máy Windows.
    demo.launch(server_name="127.0.0.1", server_port=7860, share=False)
