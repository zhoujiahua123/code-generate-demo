package org.example.code_generate.service.impl;

import com.mybatisflex.spring.service.impl.ServiceImpl;
import org.example.code_generate.model.entity.App;
import org.example.code_generate.mapper.AppMapper;
import org.example.code_generate.service.AppService;
import org.springframework.stereotype.Service;

/**
 * 应用 服务层实现。
 *
 */
@Service
public class AppServiceImpl extends ServiceImpl<AppMapper, App>  implements AppService{

}
