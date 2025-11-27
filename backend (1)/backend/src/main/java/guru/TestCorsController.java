package guru;

import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/test-cors")
public class TestCorsController {
    @GetMapping
    public String ok() { return "ok"; }
}